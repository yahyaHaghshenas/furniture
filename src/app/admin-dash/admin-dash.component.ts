import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product';
import { ConfirmDialogComponent } from '../shared/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-admin-dash',
  templateUrl: './admin-dash.component.html',
  styleUrl: './admin-dash.component.css',

})
export class AdminDashComponent implements OnInit {

  constructor(
    private router: Router,
    private productService: ProductService,
    private dialog: MatDialog,
  ) { }

  products: Product[] = [];

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getProducts().subscribe({
      next: (products) => this.products = products,
      error: (error) => console.error('Error loading products:', error),
    });
  }

  analytic() {
    this.router.navigate(['/analytic-report']);
  }

  addProduct() {
    this.router.navigate(['/admin-dash/add-product']);
  }

  editProduct(product: Product) {
    this.router.navigate(['/admin-dash/edit-product', product._id]);
  }

  deleteProduct(product: Product) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Delete product',
        message: `Delete "${product.name}"?`,
      },
    });
    dialogRef.afterClosed().subscribe((confirmed) => {
      if (!confirmed) {
        return;
      }
      this.productService.deleteProduct(product._id).subscribe({
        next: () => this.loadProducts(),
        error: (error) => console.error('Error deleting product:', error),
      });
    });
  }
}
