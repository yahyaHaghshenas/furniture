import { Component, Input, OnChanges } from '@angular/core';
import { DELIVERY_STEPS, OrderStatus, OrderStatusHistoryEntry, OrderStatusStep, PICKUP_STEPS } from '../../models/order';
import { FulfillmentMethod } from '../../models/fulfillment';

interface DisplayStep extends OrderStatusStep {
  state: 'done' | 'current' | 'upcoming';
  reachedAt: string | null;
}

@Component({
  selector: 'app-order-status-stepper',
  templateUrl: './order-status-stepper.component.html',
  styleUrl: './order-status-stepper.component.css'
})
export class OrderStatusStepperComponent implements OnChanges {
  @Input() status!: OrderStatus;
  @Input() method!: FulfillmentMethod;
  @Input() statusHistory: OrderStatusHistoryEntry[] = [];

  steps: DisplayStep[] = [];

  ngOnChanges(): void {
    const steps = this.method === 'pickup' ? PICKUP_STEPS : DELIVERY_STEPS;
    const currentIndex = steps.findIndex(s => s.key === this.status);

    this.steps = steps.map((step, index) => {
      const historyEntry = this.statusHistory?.find(h => h.status === step.key);
      return {
        ...step,
        state: index < currentIndex ? 'done' : index === currentIndex ? 'current' : 'upcoming',
        reachedAt: historyEntry?.at ?? null,
      };
    });
  }
}
