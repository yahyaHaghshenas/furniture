import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CartService } from '../services/cart.service';
import { OrderService } from '../services/order.service';
import { CheckoutService } from '../services/checkout.service';
import { CartItem } from '../models/cart-item';
import { FulfillmentDetails } from '../models/fulfillment';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-payment',
  templateUrl: './payment.component.html',
  styleUrl: './payment.component.css'
})
export class PaymentComponent implements OnInit, AfterViewInit {

  items: CartItem[] = [];
  total = 0;
  fulfillment: FulfillmentDetails | null = null;
  orderConfirmed = false;
  confirmedOrderId: string | null = null;

  @ViewChild('paymentRef', { static: false }) paymentRef!: ElementRef;

  constructor(
    private cartService: CartService,
    private orderService: OrderService,
    private checkoutService: CheckoutService,
    private snackBar: MatSnackBar,
    private router: Router,
  ) { }

  ngOnInit(): void {
    this.items = this.cartService.getItems();
    this.total = this.cartService.getTotal();

    if (!this.items.length) {
      this.router.navigate(['/cart']);
      return;
    }

    this.fulfillment = this.checkoutService.getDetails();
    if (!this.fulfillment) {
      this.router.navigate(['/checkout']);
    }
  }

  ngAfterViewInit(): void {
    if (!this.items.length || !this.fulfillment) {
      return;
    }

    this.loadPayPalScript().then(() => this.renderPayPalButtons());
  }

  private loadPayPalScript(): Promise<void> {
    return new Promise((resolve) => {
      if (window.paypal) {
        resolve();
        return;
      }
      const script = document.createElement('script');
      script.src = `https://www.paypal.com/sdk/js?currency=USD&client-id=${environment.paypalClientId}`;
      script.onload = () => resolve();
      document.body.appendChild(script);
    });
  }

  private renderPayPalButtons(): void {
    window.paypal.Buttons(
      {
        style: {
          layout: 'horizontal',
          color: 'blue',
          shape: 'rect',
          label: 'paypal',
        },
        createOrder: (data: any, actions: any) => {
          return actions.order.create({
            purchase_units: [{
              amount: {
                value: this.total.toFixed(2),
              },
            }],
          });
        },
        onApprove: (data: any, actions: any) => {
          return actions.order.capture().then((details: any) => this.handleApproval(data, details));
        },
        onError: (err: any) => {
          console.error('PayPal error:', err);
          this.snackBar.open('Payment failed. Please try again.', 'Dismiss', { duration: 4000 });
        },
      }
    ).render(this.paymentRef.nativeElement);
  }

  handleApproval(data: any, details: any) {
    const order = {
      items: this.items.map(item => ({
        productId: item.productId,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      })),
      total: this.total,
      fulfillment: this.fulfillment,
      paypal: {
        orderId: data.orderID,
        payerId: details.payer?.payer_id,
        payerEmail: details.payer?.email_address,
        status: details.status,
      },
    };

    this.orderService.createOrder(order).subscribe({
      next: (res) => {
        this.confirmedOrderId = res._id;
        this.orderConfirmed = true;
        this.cartService.clear();
        this.checkoutService.clear();
      },
      error: (error) => {
        console.error('Error saving order:', error);
        this.snackBar.open('Payment captured but saving your order failed — please contact support.', 'Dismiss', { duration: 8000 });
      },
    });
  }

  continueShopping(): void {
    this.router.navigate(['/products']);
  }
}
