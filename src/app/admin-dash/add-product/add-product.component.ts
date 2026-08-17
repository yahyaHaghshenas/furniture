import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product';

@Component({
  selector: 'app-add-product',
  templateUrl: './add-product.component.html',
  styleUrl: './add-product.component.css'
})
export class AddProductComponent {

  product: Partial<Product> = {
    name: '',
    description: '',
    price: undefined,
    imageUrl: '',
  };

  constructor(private router: Router, private productService: ProductService) { }

  save() {
    this.productService.createProduct(this.product).subscribe({
      next: () => this.router.navigate(['/admin-dash']),
      error: (error) => console.error('Error creating product:', error),
    });
  }

  cancel() {
    this.router.navigate(['/admin-dash']);
  }
}
