import { Address } from './user';

export type FulfillmentMethod = 'pickup' | 'delivery';
export type TimeWindow = 'morning' | 'afternoon' | 'evening';

export interface PickupLocation {
  name: string;
  address: string;
}

export interface FulfillmentDetails {
  method: FulfillmentMethod;
  scheduledDate: string;
  timeWindow: TimeWindow;
  address: Address | null;
  phone: string | null;
  pickupLocation: PickupLocation | null;
  instructions: string | null;
}
