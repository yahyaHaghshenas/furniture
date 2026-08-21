import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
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

  onDrop(event: CdkDragDrop<Product[]>): void {
    // Sorting is disabled on the drop list (see template) because CDK's built-in
    // auto-sort only tracks a single axis and misbehaves on a wrapping grid — it
    // would land items one slot off horizontally, or snap to the first column of
    // a row. Instead, the DOM stays static during the drag and we work out the
    // real target slot ourselves from the actual drop coordinates.
    const targetIndex = this.getDropIndex(event);
    moveItemInArray(this.products, event.previousIndex, targetIndex);
    this.applyFilter();
    this.productService.reorderProducts(this.products.map(p => p._id)).subscribe({
      error: (error) => {
        console.error('Error saving product order:', error);
        this.loadProducts();
      },
    });
  }

  private getDropIndex(event: CdkDragDrop<Product[]>): number {
    const cardEls = Array.from(
      event.container.element.nativeElement.querySelectorAll<HTMLElement>('.product-card')
    );
    const dropPoint = event.dropPoint;

    let targetIndex = event.previousIndex;
    let minDistance = Infinity;
    cardEls.forEach((el, index) => {
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const distance = Math.hypot(dropPoint.x - centerX, dropPoint.y - centerY);
      if (distance < minDistance) {
        minDistance = distance;
        targetIndex = index;
      }
    });
    return targetIndex;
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
