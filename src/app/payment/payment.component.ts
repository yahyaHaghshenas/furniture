// import { Component, ElementRef, OnInit, ViewChild, AfterViewInit } from '@angular/core';
// import { ActivatedRoute } from '@angular/router';
// import { ProductService } from '../services/product.service';
// import { Product } from '../models/product';

// declare var paypal: any;

// @Component({
//   selector: 'app-payment',
//   templateUrl: './payment.component.html',
//   styleUrls: ['./payment.component.css']
// })
// export class PaymentComponent implements OnInit {
//   product: Product | null = null;
//   quantity = 1;
//   totalAmount = 0;

//   @ViewChild('paymentRef', { static: false }) paymentRef!: ElementRef;

//   constructor(
//     private route: ActivatedRoute,
//     private productService: ProductService
//   ) {}

//   ngOnInit(): void {
//     const productId = this.route.snapshot.paramMap.get('id')!;
//     this.getProductDetails(productId);
//   }

  

//   getProductDetails(productId: string) {
//     this.productService.getProductById(productId).subscribe(
//       (product: Product) => {
//         this.product = product;
//         this.calculateTotalAmount();
//         this.loadPayPalScript();
//       },
//       (error) => {
//         console.error('Error getting product details:', error);
//       }
//     );
//   }

//   loadPayPalScript() {
//     if (window.paypal) {
//       this.initializePayPalButtons();
//     } else {
//       const script = document.createElement('script');
//       script.src = 'https://www.paypal.com/sdk/js?currency=USD&client-id=AZurNhNKy1UYuhlj8-87m--GfGTlQn7i5e3KEieYo2xzCbyUuVm_STixSzkKYdJVAjra7EG3fbDF2an0';
//       script.async = true;
//       script.onload = () => this.initializePayPalButtons();
//       document.body.appendChild(script);
//     }
//   }

//   calculateTotalAmount() {
//     if (this.product) {
//       this.totalAmount = this.product.price * this.quantity;
//     }
//   }

//   initializePayPalButtons() {
//     if (this.product && this.paymentRef) {
//       paypal.Buttons({
//         createOrder: (data: any, actions: any) => {
//           return actions.order.create({
//             purchase_units: [{
//               amount: {
//                 value: this.totalAmount.toFixed(2)
//               }
//             }]
//           });
//         },
//         onApprove: (data: any, actions: any) => {
//           return actions.order.capture().then((details: any) => {
//             alert('Transaction completed by ' + details.payer.name.given_name);
//           });
//         }
//       }).render(this.paymentRef.nativeElement);
//     }
//   }
// }

import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
//import {PaymentService } from '../payment.service';
@Component({
  selector: 'app-payment',
  templateUrl: './payment.component.html',
  styleUrl: './payment.component.css'
})
export class PaymentComponent implements OnInit {
 amount = 0;

 @ViewChild('paymentRef', {static: true}) paymentRef!: ElementRef;

 //constructor(private router: Router, private payment: PaymentService){}
 
 ngOnInit(): void {
   //this.amount = this.payment.totalAmount;  
   this.amount = 1200;
   window.paypal.Buttons(
    {
      style:{
        layout: 'horizontal',
        color: 'blue',
        shape: 'rect',
        label: 'paypal',
      }
    }
   ).render(this.paymentRef.nativeElement);
 }

//  cancel(){
//   this.router.navigate(['./order']);
//  }



}