import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CategoryService } from '../../services/category.service';
import { Product, ProductAttribute } from '../../models/product';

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
    images: [],
    attributes: [],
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

  addImageField(): void {
    this.product.images = [...(this.product.images || []), ''];
  }

  removeImageField(index: number): void {
    this.product.images = (this.product.images || []).filter((_, i) => i !== index);
  }

  addAttributeField(): void {
    this.product.attributes = [...(this.product.attributes || []), { key: '', value: '' }];
  }

  removeAttributeField(index: number): void {
    this.product.attributes = (this.product.attributes || []).filter((_, i) => i !== index);
  }

  save() {
    const payload = {
      ...this.product,
      images: (this.product.images || []).map(url => url.trim()).filter(url => url.length > 0),
      attributes: (this.product.attributes || [])
        .map((attr: ProductAttribute) => ({ key: attr.key.trim(), value: attr.value.trim() }))
        .filter((attr: ProductAttribute) => attr.key.length > 0 && attr.value.length > 0),
    };
    this.productService.createProduct(payload).subscribe({
      next: () => this.router.navigate(['/admin-dash/products']),
      error: (error) => console.error('Error creating product:', error),
    });
  }

  cancel() {
    this.router.navigate(['/admin-dash/products']);
  }
}
