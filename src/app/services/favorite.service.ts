import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, map } from 'rxjs';
import { Product } from '../models/product';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class FavoriteService {
  private apiUrl = 'http://localhost:3000/api/favorites';

  private favoritesSubject = new BehaviorSubject<Product[]>([]);

  readonly favorites$: Observable<Product[]> = this.favoritesSubject.asObservable();
  readonly favoriteIds$: Observable<Set<string>> = this.favorites$.pipe(
    map(list => new Set(list.map(p => p._id)))
  );
  readonly count$: Observable<number> = this.favorites$.pipe(map(list => list.length));

  constructor(private http: HttpClient, private authService: AuthService) {
    this.authService.currentUser$.subscribe(user => {
      if (user) {
        this.refresh();
      } else {
        this.favoritesSubject.next([]);
      }
    });
  }

  refresh(): void {
    this.http.get<Product[]>(this.apiUrl).subscribe({
      next: list => this.favoritesSubject.next(list),
      error: () => this.favoritesSubject.next([]),
    });
  }

  isFavorite(productId: string): boolean {
    return this.favoritesSubject.value.some(p => p._id === productId);
  }

  toggle(product: Product): void {
    const isFav = this.isFavorite(product._id);
    const optimistic = isFav
      ? this.favoritesSubject.value.filter(p => p._id !== product._id)
      : [product, ...this.favoritesSubject.value];
    this.favoritesSubject.next(optimistic);

    const request$ = isFav
      ? this.http.delete(`${this.apiUrl}/${product._id}`)
      : this.http.post(`${this.apiUrl}/${product._id}`, {});

    request$.subscribe({ error: () => this.refresh() });
  }
}
