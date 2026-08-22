import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, map } from 'rxjs';
import { CartItem } from '../models/cart-item';
import { Product } from '../models/product';
import { AuthService } from './auth.service';

const STORAGE_PREFIX = 'furnistore_cart_';
const GUEST_KEY = `${STORAGE_PREFIX}guest`;

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private currentKey: string | null = null;
  private itemsSubject: BehaviorSubject<CartItem[]>;

  readonly items$: Observable<CartItem[]>;
  readonly count$: Observable<number>;
  readonly total$: Observable<number>;

  constructor(private authService: AuthService) {
    this.itemsSubject = new BehaviorSubject<CartItem[]>([]);

    this.items$ = this.itemsSubject.asObservable();
    this.count$ = this.items$.pipe(
      map(items => items.reduce((sum, item) => sum + item.quantity, 0))
    );
    this.total$ = this.items$.pipe(
      map(items => items.reduce((sum, item) => sum + item.price * item.quantity, 0))
    );

    this.authService.currentUser$.subscribe(user => this.onUserChange(user?._id ?? null));
  }

  private keyFor(userId: string | null): string {
    return userId ? `${STORAGE_PREFIX}${userId}` : GUEST_KEY;
  }

  private onUserChange(userId: string | null): void {
    const nextKey = this.keyFor(userId);

    // Whenever we resolve to a logged-in user and there's leftover guest-cart
    // data sitting around (added before signing in, whether or not that
    // happened in the same app session), fold it into their cart so nothing
    // gets silently lost. This covers both an in-session guest->login
    // transition and a fresh page load that starts out already logged in.
    if (userId && localStorage.getItem(GUEST_KEY) !== null) {
      const merged = this.mergeItems(this.readFromStorage(nextKey), this.readFromStorage(GUEST_KEY));
      localStorage.removeItem(GUEST_KEY);
      this.currentKey = nextKey;
      this.persist(merged);
      return;
    }

    if (nextKey === this.currentKey) {
      return;
    }

    this.currentKey = nextKey;
    this.itemsSubject.next(this.readFromStorage(nextKey));
  }

  private mergeItems(base: CartItem[], extra: CartItem[]): CartItem[] {
    const items = base.map(item => ({ ...item }));
    for (const item of extra) {
      const existing = items.find(i => i.productId === item.productId);
      if (existing) {
        existing.quantity += item.quantity;
      } else {
        items.push({ ...item });
      }
    }
    return items;
  }

  private readFromStorage(key: string): CartItem[] {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  }

  private persist(items: CartItem[]): void {
    localStorage.setItem(this.currentKey!, JSON.stringify(items));
    this.itemsSubject.next(items);
  }

  addItem(product: Product, quantity: number = 1): void {
    const items = [...this.itemsSubject.value];
    const existing = items.find(item => item.productId === product._id);
    if (existing) {
      existing.quantity += quantity;
    } else {
      items.push({
        productId: product._id,
        name: product.name,
        price: product.price,
        imageUrl: product.imageUrl,
        quantity,
      });
    }
    this.persist(items);
  }

  removeItem(productId: string): void {
    this.persist(this.itemsSubject.value.filter(item => item.productId !== productId));
  }

  updateQuantity(productId: string, quantity: number): void {
    if (quantity <= 0) {
      this.removeItem(productId);
      return;
    }
    const items = this.itemsSubject.value.map(item =>
      item.productId === productId ? { ...item, quantity } : item
    );
    this.persist(items);
  }

  clear(): void {
    this.persist([]);
  }

  getItems(): CartItem[] {
    return this.itemsSubject.value;
  }

  getTotal(): number {
    return this.itemsSubject.value.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  getCount(): number {
    return this.itemsSubject.value.reduce((sum, item) => sum + item.quantity, 0);
  }
}
