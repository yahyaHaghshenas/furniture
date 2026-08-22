import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Order } from '../models/order';
import { OrderService } from '../services/order.service';

@Component({
  selector: 'app-order-detail',
  templateUrl: './order-detail.component.html',
  styleUrl: './order-detail.component.css'
})
export class OrderDetailComponent implements OnInit {

  order: Order | null = null;
  loading = true;
  notFound = false;
  downloading = false;

  constructor(
    private route: ActivatedRoute,
    private orderService: OrderService,
    private snackBar: MatSnackBar,
  ) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id')!;
      this.loadOrder(id);
    });
  }

  private loadOrder(id: string): void {
    this.loading = true;
    this.notFound = false;
    this.orderService.getOrderById(id).subscribe({
      next: (order) => {
        this.order = order;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading order:', error);
        this.loading = false;
        this.notFound = true;
      },
    });
  }

  get estimatedArrivalLabel(): string {
    if (!this.order) {
      return '';
    }
    const prefix = this.order.fulfillment.method === 'delivery'
      ? 'Estimated delivery'
      : 'Ready for pickup around';
    const window = this.order.fulfillment.timeWindow;
    const windowLabel = window ? window.charAt(0).toUpperCase() + window.slice(1) : '';
    return `${prefix}: ${this.order.fulfillment.scheduledDate} (${windowLabel})`;
  }

  async downloadReceipt(): Promise<void> {
    if (!this.order || this.downloading) {
      return;
    }
    this.downloading = true;
    try {
      const { jsPDF } = await import('jspdf');
      const order = this.order;
      const doc = new jsPDF();

      let y = 20;
      doc.setFontSize(18);
      doc.text('FurniStore', 14, y);
      doc.setFontSize(11);
      doc.text('Order Receipt', 14, y + 7);

      y += 20;
      doc.setFontSize(10);
      doc.text(`Order #: ${order._id}`, 14, y);
      doc.text(`Date: ${new Date(order.createdAt).toLocaleString()}`, 14, y + 6);
      doc.text(`Status: ${order.status.replace(/_/g, ' ')}`, 14, y + 12);

      y += 24;
      doc.setFontSize(12);
      doc.text('Items', 14, y);
      y += 6;
      doc.setFontSize(10);
      doc.setDrawColor(200);
      doc.line(14, y, 196, y);
      y += 6;

      order.items.forEach(item => {
        doc.text(`${item.name} x${item.quantity}`, 14, y);
        doc.text(`$${(item.price * item.quantity).toFixed(2)}`, 180, y, { align: 'right' });
        y += 7;
      });

      y += 2;
      doc.line(14, y, 196, y);
      y += 8;
      doc.setFontSize(12);
      doc.text('Total', 14, y);
      doc.text(`$${order.total.toFixed(2)}`, 180, y, { align: 'right' });

      y += 16;
      doc.setFontSize(12);
      doc.text(order.fulfillment.method === 'delivery' ? 'Delivery Details' : 'Pickup Details', 14, y);
      y += 7;
      doc.setFontSize(10);
      doc.text(`${order.fulfillment.scheduledDate} - ${order.fulfillment.timeWindow}`, 14, y);
      y += 6;

      if (order.fulfillment.method === 'delivery' && order.fulfillment.address) {
        const a = order.fulfillment.address;
        doc.text(`${a.street || ''}, ${a.city || ''}${a.state ? ', ' + a.state : ''}, ${a.country || ''}`, 14, y);
        y += 6;
      } else if (order.fulfillment.method === 'pickup' && order.fulfillment.pickupLocation) {
        doc.text(`${order.fulfillment.pickupLocation.name} - ${order.fulfillment.pickupLocation.address}`, 14, y);
        y += 6;
      }

      doc.save(`receipt-${order._id}.pdf`);
    } catch (error) {
      console.error('Error generating receipt PDF:', error);
      this.snackBar.open('Could not generate the receipt. Please try again.', 'Dismiss', { duration: 4000 });
    } finally {
      this.downloading = false;
    }
  }
}
