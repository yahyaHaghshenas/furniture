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
  filteredProducts: Product[] = [];
  searchTerm = '';
  loading = true;

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts() {
    this.loading = true;
    this.productService.getProducts().subscribe({
      next: (products) => {
        this.products = products;
        this.applyFilter();
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading products:', error);
        this.loading = false;
      },
    });
  }

  applyFilter(): void {
    const term = this.searchTerm.trim().toLowerCase();
    this.filteredProducts = term
      ? this.products.filter(product =>
          product.name.toLowerCase().includes(term) ||
          (product.category || '').toLowerCase().includes(term))
      : this.products;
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
