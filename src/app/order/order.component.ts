import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ProductService } from '../services/product.service';
import { CartService } from '../services/cart.service';
import { Product } from '../models/product';

@Component({
  selector: 'app-order',
  templateUrl: './order.component.html',
  styleUrl: './order.component.css'
})
export class OrderComponent implements OnInit {

  product: Product | null = null;
  quantity = 1;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService,
    private snackBar: MatSnackBar,
    private router: Router
  ) { }

  ngOnInit() {
    const productId = this.route.snapshot.paramMap.get('id')!;
    this.getProductDetails(productId);
  }

  getProductDetails(productId: string) {
    this.productService.getProductById(productId).subscribe(
      (product: Product) => {
        this.product = product;
      },
      (error) => {
        console.error('Error getting product details:', error);
      }
    );
  }

  addToCart() {
    if (!this.product) {
      return;
    }
    this.cartService.addItem(this.product, this.quantity);
    const snackBarRef = this.snackBar.open(`Added "${this.product.name}" to cart`, 'View Cart', { duration: 3000 });
    snackBarRef.onAction().subscribe(() => this.router.navigate(['/cart']));
  }
}
