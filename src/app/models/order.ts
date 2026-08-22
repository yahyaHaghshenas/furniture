import { FulfillmentDetails } from './fulfillment';

export type OrderStatus =
  | 'received'
  | 'processing'
  | 'out_for_delivery'
  | 'delivered'
  | 'ready_for_pickup'
  | 'picked_up';

export interface OrderStatusStep {
  key: OrderStatus;
  label: string;
  icon: string;
}

export const DELIVERY_STEPS: OrderStatusStep[] = [
  { key: 'received', label: 'Order Received', icon: 'receipt_long' },
  { key: 'processing', label: 'In Warehouse', icon: 'inventory_2' },
  { key: 'out_for_delivery', label: 'Out for Delivery', icon: 'local_shipping' },
  { key: 'delivered', label: 'Delivered', icon: 'home' },
];

export const PICKUP_STEPS: OrderStatusStep[] = [
  { key: 'received', label: 'Order Received', icon: 'receipt_long' },
  { key: 'processing', label: 'In Warehouse', icon: 'inventory_2' },
  { key: 'ready_for_pickup', label: 'Ready for Pickup', icon: 'storefront' },
  { key: 'picked_up', label: 'Picked Up', icon: 'task_alt' },
];

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
}

export interface OrderStatusHistoryEntry {
  status: OrderStatus;
  at: string;
}

export interface OrderPaypalInfo {
  orderId: string;
  payerId?: string;
  payerEmail?: string;
  status: string;
}

export interface Order {
  _id: string;
  userId: string;
  items: OrderItem[];
  total: number;
  currency: string;
  paypal: OrderPaypalInfo;
  fulfillment: FulfillmentDetails;
  status: OrderStatus;
  statusHistory: OrderStatusHistoryEntry[];
  createdAt: string;
}
