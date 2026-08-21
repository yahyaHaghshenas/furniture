import { Injectable } from '@angular/core';
import { FulfillmentDetails } from '../models/fulfillment';

const STORAGE_KEY = 'furnistore_checkout';

@Injectable({
  providedIn: 'root'
})
export class CheckoutService {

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
