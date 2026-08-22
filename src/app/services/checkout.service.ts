import { Injectable } from '@angular/core';
import { FulfillmentDetails } from '../models/fulfillment';
import { AuthService } from './auth.service';

const STORAGE_KEY = 'furnistore_checkout';

@Injectable({
  providedIn: 'root'
})
export class CheckoutService {

  private currentUserId: string | null = null;

  constructor(private authService: AuthService) {
    this.currentUserId = this.authService.getCurrentUser()?._id ?? null;
    // A change of logged-in user means any pending fulfillment selection
    // belonged to someone else's session — drop it rather than leak it.
    this.authService.currentUser$.subscribe(user => {
      const userId = user?._id ?? null;
      if (userId !== this.currentUserId) {
        this.currentUserId = userId;
        this.clear();
      }
    });
  }

  setDetails(details: FulfillmentDetails): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(details));
  }

  getDetails(): FulfillmentDetails | null {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  }

  clear(): void {
    localStorage.removeItem(STORAGE_KEY);
  }
}
