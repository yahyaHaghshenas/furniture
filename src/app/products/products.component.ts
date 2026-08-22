import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ProductService } from '../services/product.service';
import { CartService } from '../services/cart.service';
import { CategoryService } from '../services/category.service';
import { ReviewService } from '../services/review.service';
import { Product } from '../models/product';
import { ReviewSummary } from '../models/review';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrl: './products.component.css',
  providers: [ProductService]
})


export class ProductsComponent implements OnInit {

  products: Product[] = [];
  categories: any[] = [];
  activeCategory: string | null = null;
  ratingSummaries = new Map<string, ReviewSummary>();

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService,
    private categoryService: CategoryService,
    private reviewService: ReviewService,
    private snackBar: MatSnackBar,
  ) { }

  ngOnInit(): void {
    this.categoryService.getCategories().subscribe({
      next: (categories) => this.categories = categories,
      error: (error) => console.error('Error loading categories:', error),
    });
    this.route.queryParams.subscribe(params => {
      this.activeCategory = params['category'] || null;
      this.getProducts();
    });
  }


  getProducts() {
    this.productService.getProducts(this.activeCategory || undefined).subscribe(
      products => {
        this.products = products;
        this.loadRatingSummaries(products.map(p => p._id));
      },
      error => {
        console.error('Error getting products:', error);
      }
    );
  }

  private loadRatingSummaries(productIds: string[]): void {
    this.reviewService.getSummaries(productIds).subscribe({
      next: (summaries) => {
        this.ratingSummaries = new Map(summaries.map(s => [s.productId, s]));
      },
      error: (error) => console.error('Error loading rating summaries:', error),
    });
  }

  ratingFor(productId: string): ReviewSummary | undefined {
    return this.ratingSummaries.get(productId);
  }

  addToCart(product: Product) {
    this.cartService.addItem(product, 1);
    const snackBarRef = this.snackBar.open(`Added "${product.name}" to cart`, 'View Cart', { duration: 3000 });
    snackBarRef.onAction().subscribe(() => this.router.navigate(['/cart']));
  }

}
