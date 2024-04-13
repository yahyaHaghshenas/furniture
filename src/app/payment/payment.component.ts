import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product';

@Component({
  selector: 'app-payment',
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.css']
})
export class PaymentComponent implements OnInit {
  product: Product | null = null;
  quantity = 1;
  totalAmount = 0;

  @ViewChild('paymentRef', { static: true }) paymentRef!: ElementRef;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    const productId = this.route.snapshot.paramMap.get('id')!;
    this.getProductDetails(productId);
  }

  getProductDetails(productId: string) {
    this.productService.getProductById(productId).subscribe(
      (product: Product) => {
        this.product = product;
        this.calculateTotalAmount();
        this.initializePayPalButtons();
      },
      (error) => {
        console.error('Error getting product details:', error);
      }
    );
  }

  calculateTotalAmount() {
    if (this.product) {
      this.totalAmount = this.product.price * this.quantity;
    }
  }

  initializePayPalButtons() {
    window.paypal.Buttons({
      style: {
        layout: 'horizontal',
        color: 'blue',
        shape: 'rect',
        label: 'paypal',
      }
    }).render(this.paymentRef.nativeElement);
  }
}