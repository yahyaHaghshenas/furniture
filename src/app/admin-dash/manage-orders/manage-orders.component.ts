import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Order, DELIVERY_STEPS, PICKUP_STEPS, OrderStatusStep } from '../../models/order';
import { OrderService } from '../../services/order.service';

@Component({
  selector: 'app-manage-orders',
  templateUrl: './manage-orders.component.html',
  styleUrl: './manage-orders.component.css'
})
export class ManageOrdersComponent implements OnInit {

  orders: Order[] = [];
  loading = true;
  updatingId: string | null = null;

  constructor(
    private orderService: OrderService,
    private snackBar: MatSnackBar,
  ) { }

  ngOnInit(): void {
    this.loadOrders();
  }

  private loadOrders(): void {
    this.loading = true;
    this.orderService.getOrders().subscribe({
      next: (orders) => {
        this.orders = orders;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading orders:', error);
        this.loading = false;
      },
    });
  }

  private stepsFor(order: Order): OrderStatusStep[] {
    return order.fulfillment.method === 'pickup' ? PICKUP_STEPS : DELIVERY_STEPS;
  }

  nextStep(order: Order): OrderStatusStep | null {
    const steps = this.stepsFor(order);
    const currentIndex = steps.findIndex(s => s.key === order.status);
    return currentIndex >= 0 && currentIndex < steps.length - 1 ? steps[currentIndex + 1] : null;
  }

  advance(order: Order): void {
    const next = this.nextStep(order);
    if (!next) {
      return;
    }
    this.updatingId = order._id;
    this.orderService.updateStatus(order._id, next.key).subscribe({
      next: () => {
        this.updatingId = null;
        this.loadOrders();
      },
      error: (error) => {
        console.error('Error updating order status:', error);
        this.updatingId = null;
        this.snackBar.open('Could not update order status. Please try again.', 'Dismiss', { duration: 4000 });
      },
    });
  }
}
