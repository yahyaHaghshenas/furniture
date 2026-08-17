import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product';

@Component({
  selector: 'app-edit-product',
  templateUrl: './edit-product.component.html',
  styleUrl: './edit-product.component.css'
})
export class EditProductComponent implements OnInit {

  productId: string = '';
  product: Partial<Product> = {
    name: '',
    description: '',
    price: undefined,
    imageUrl: '',
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
  ) { }

  ngOnInit(): void {
    this.productId = this.route.snapshot.params['id'];
    this.productService.getProductById(this.productId).subscribe({
      next: (product) => this.product = product,
      error: (error) => console.error('Error loading product:', error),
    });
  }

  save() {
    this.productService.updateProduct(this.productId, this.product).subscribe({
      next: () => this.router.navigate(['/admin-dash']),
      error: (error) => console.error('Error updating product:', error),
    });
  }

  cancel() {
    this.router.navigate(['/admin-dash']);
  }
}
