import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { ProductService } from '../services/product.service';
import { CartService } from '../services/cart.service';
import { Product } from '../models/product';
import { ImageLightboxComponent } from '../shared/image-lightbox/image-lightbox.component';

@Component({
  selector: 'app-order',
  templateUrl: './order.component.html',
  styleUrl: './order.component.css'
})
export class OrderComponent implements OnInit {

  product: Product | null = null;
  quantity = 1;
  loading = true;
  notFound = false;

  galleryImages: string[] = [];
  activeImage = '';
  zooming = false;
  zoomOrigin = '50% 50%';

  relatedProducts: Product[] = [];

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog,
    private router: Router
  ) { }

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const productId = params.get('id')!;
      this.getProductDetails(productId);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    });
  }

  getProductDetails(productId: string) {
    this.loading = true;
    this.notFound = false;
    this.productService.getProductById(productId).subscribe(
      (product: Product) => {
        this.product = product;
        this.galleryImages = Array.from(new Set([product.imageUrl, ...(product.images || [])].filter(Boolean)));
        this.activeImage = this.galleryImages[0] || product.imageUrl;
        this.quantity = 1;
        this.loading = false;
        this.loadRelatedProducts(product);
      },
      (error) => {
        console.error('Error getting product details:', error);
        this.loading = false;
        this.notFound = true;
      }
    );
  }

  private loadRelatedProducts(product: Product): void {
    if (!product.category) {
      this.relatedProducts = [];
      return;
    }
    this.productService.getProducts(product.category).subscribe({
      next: (products) => {
        this.relatedProducts = products.filter(p => p._id !== product._id).slice(0, 4);
      },
      error: (error) => console.error('Error loading related products:', error),
    });
  }

  onZoomMove(event: MouseEvent): void {
    const target = event.currentTarget as HTMLElement;
    const rect = target.getBoundingClientRect();
    const xPercent = ((event.clientX - rect.left) / rect.width) * 100;
    const yPercent = ((event.clientY - rect.top) / rect.height) * 100;
    this.zoomOrigin = `${xPercent}% ${yPercent}%`;
  }

  openLightbox(): void {
    if (!this.product || !this.galleryImages.length) {
      return;
    }
    this.dialog.open(ImageLightboxComponent, {
      panelClass: 'lightbox-dialog-panel',
      maxWidth: '95vw',
      data: {
        images: this.galleryImages,
        startIndex: Math.max(this.galleryImages.indexOf(this.activeImage), 0),
        name: this.product.name,
      },
    });
  }

  incrementQty(): void {
    this.quantity++;
  }

  decrementQty(): void {
    if (this.quantity > 1) {
      this.quantity--;
    }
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
