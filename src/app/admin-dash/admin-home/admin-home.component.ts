import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CategoryService } from '../../services/category.service';

interface DashboardAction {
  label: string;
  icon: string;
  path: string;
}

@Component({
  selector: 'app-admin-home',
  templateUrl: './admin-home.component.html',
  styleUrl: './admin-home.component.css'
})
export class AdminHomeComponent implements OnInit {

  actions: DashboardAction[] = [
    { label: 'Add Product', icon: 'add_box', path: '/admin-dash/add-product' },
    { label: 'Add or Edit Categories', icon: 'edit', path: '/admin-dash/categories' },
    { label: 'Analytic Reports', icon: 'bar_chart', path: '/analytic-report' },
    { label: 'Edit / Remove Products', icon: 'inventory_2', path: '/admin-dash/products' },
  ];

  productCount = 0;
  categoryCount = 0;

  constructor(
    private router: Router,
    private productService: ProductService,
    private categoryService: CategoryService,
  ) { }

  ngOnInit(): void {
    this.productService.getProducts().subscribe({
      next: (products) => this.productCount = products.length,
      error: (error) => console.error('Error loading products:', error),
    });
    this.categoryService.getCategories().subscribe({
      next: (categories) => this.categoryCount = categories.length,
      error: (error) => console.error('Error loading categories:', error),
    });
  }

  navigate(path: string): void {
    this.router.navigate([path]);
  }
}
