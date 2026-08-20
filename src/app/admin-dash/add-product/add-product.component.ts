import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CategoryService } from '../../services/category.service';
import { Product } from '../../models/product';

@Component({
  selector: 'app-add-product',
  templateUrl: './add-product.component.html',
  styleUrl: './add-product.component.css'
})
export class AddProductComponent implements OnInit {

  product: Partial<Product> = {
    name: '',
    description: '',
    price: undefined,
    imageUrl: '',
    category: '',
  };

  categories: any[] = [];

  constructor(
    private router: Router,
    private productService: ProductService,
    private categoryService: CategoryService,
  ) { }

  ngOnInit(): void {
    this.categoryService.getCategories().subscribe({
      next: (categories) => this.categories = categories,
      error: (error) => console.error('Error loading categories:', error),
    });
  }

  save() {
    this.productService.createProduct(this.product).subscribe({
      next: () => this.router.navigate(['/admin-dash/products']),
      error: (error) => console.error('Error creating product:', error),
    });
  }

  cancel() {
    this.router.navigate(['/admin-dash/products']);
  }
}
