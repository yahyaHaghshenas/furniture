import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { ProductService } from '../services/product.service';
import { CartService } from '../services/cart.service';
import { ReviewService } from '../services/review.service';
import { AuthService } from '../services/auth.service';
import { Product } from '../models/product';
import { Review } from '../models/review';
import { ImageLightboxComponent } from '../shared/image-lightbox/image-lightbox.component';
import { VideoLightboxComponent } from '../shared/video-lightbox/video-lightbox.component';

const MAX_PHOTOS = 5;
const MAX_VIDEOS = 2;
const MAX_FILE_SIZE = 50 * 1024 * 1024;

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

  // Reviews
  reviews: Review[] = [];
  myReview: Review | null = null;

  ratingInput = 0;
  commentInput = '';
  keptPhotoUrls: string[] = [];
  keptVideoUrls: string[] = [];
  newPhotoFiles: File[] = [];
  newPhotoPreviews: string[] = [];
  newVideoFiles: File[] = [];
  newVideoPreviews: string[] = [];
  submittingReview = false;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService,
    private reviewService: ReviewService,
    private authService: AuthService,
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
        this.loadReviews(product._id);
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

  private loadReviews(productId: string): void {
    this.reviewService.getReviews(productId).subscribe({
      next: (reviews) => {
        this.reviews = reviews;
        const currentUser = this.authService.getCurrentUser();
        this.myReview = currentUser ? reviews.find(r => r.userId === currentUser._id) || null : null;
        this.resetForm();
      },
      error: (error) => console.error('Error loading reviews:', error),
    });
  }

  get avgRating(): number {
    if (!this.reviews.length) {
      return 0;
    }
    return this.reviews.reduce((sum, r) => sum + r.rating, 0) / this.reviews.length;
  }

  get isLoggedIn(): boolean {
    return !!this.authService.getCurrentUser();
  }

  resetForm(): void {
    this.ratingInput = this.myReview?.rating || 0;
    this.commentInput = this.myReview?.comment || '';
    this.keptPhotoUrls = this.myReview?.photos ? [...this.myReview.photos] : [];
    this.keptVideoUrls = this.myReview?.videos ? [...this.myReview.videos] : [];
    this.newPhotoFiles = [];
    this.newPhotoPreviews = [];
    this.newVideoFiles = [];
    this.newVideoPreviews = [];
  }

  onPhotoFilesSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const files = Array.from(input.files || []);
    input.value = '';

    const remainingSlots = MAX_PHOTOS - this.keptPhotoUrls.length - this.newPhotoFiles.length;
    if (remainingSlots <= 0) {
      this.snackBar.open(`You can attach up to ${MAX_PHOTOS} photos`, 'Close', { duration: 3000 });
      return;
    }

    for (const file of files.slice(0, remainingSlots)) {
      if (file.size > MAX_FILE_SIZE) {
        this.snackBar.open(`"${file.name}" is larger than 50MB`, 'Close', { duration: 3000 });
        continue;
      }
      this.newPhotoFiles.push(file);
      this.newPhotoPreviews.push(URL.createObjectURL(file));
    }
  }

  onVideoFilesSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const files = Array.from(input.files || []);
    input.value = '';

    const remainingSlots = MAX_VIDEOS - this.keptVideoUrls.length - this.newVideoFiles.length;
    if (remainingSlots <= 0) {
      this.snackBar.open(`You can attach up to ${MAX_VIDEOS} videos`, 'Close', { duration: 3000 });
      return;
    }

    for (const file of files.slice(0, remainingSlots)) {
      if (file.size > MAX_FILE_SIZE) {
        this.snackBar.open(`"${file.name}" is larger than 50MB`, 'Close', { duration: 3000 });
        continue;
      }
      this.newVideoFiles.push(file);
      this.newVideoPreviews.push(URL.createObjectURL(file));
    }
  }

  removeKeptPhoto(url: string): void {
    this.keptPhotoUrls = this.keptPhotoUrls.filter(u => u !== url);
  }

  removeKeptVideo(url: string): void {
    this.keptVideoUrls = this.keptVideoUrls.filter(u => u !== url);
  }

  removeNewPhoto(index: number): void {
    this.newPhotoFiles.splice(index, 1);
    this.newPhotoPreviews.splice(index, 1);
  }

  removeNewVideo(index: number): void {
    this.newVideoFiles.splice(index, 1);
    this.newVideoPreviews.splice(index, 1);
  }

  submitReview(): void {
    if (!this.product || !this.ratingInput || this.submittingReview) {
      return;
    }
    this.submittingReview = true;

    const filesToUpload = [...this.newPhotoFiles, ...this.newVideoFiles];
    const upload$ = filesToUpload.length ? this.reviewService.uploadMedia(filesToUpload) : null;

    const proceed = (uploadedUrls: string[]) => {
      const newPhotoUrls = uploadedUrls.slice(0, this.newPhotoFiles.length);
      const newVideoUrls = uploadedUrls.slice(this.newPhotoFiles.length);

      this.reviewService.submitReview(this.product!._id, {
        rating: this.ratingInput,
        comment: this.commentInput.trim(),
        photos: [...this.keptPhotoUrls, ...newPhotoUrls],
        videos: [...this.keptVideoUrls, ...newVideoUrls],
      }).subscribe({
        next: () => {
          this.submittingReview = false;
          this.snackBar.open('Thanks for your review!', 'Close', { duration: 3000 });
          this.loadReviews(this.product!._id);
        },
        error: (error) => {
          console.error('Error submitting review:', error);
          this.submittingReview = false;
          this.snackBar.open('Could not submit your review. Please try again.', 'Dismiss', { duration: 4000 });
        },
      });
    };

    if (upload$) {
      upload$.subscribe({
        next: (res) => proceed(res.urls),
        error: (error) => {
          console.error('Error uploading review media:', error);
          this.submittingReview = false;
          this.snackBar.open('Could not upload your photos/videos. Please try again.', 'Dismiss', { duration: 4000 });
        },
      });
    } else {
      proceed([]);
    }
  }

  deleteMyReview(): void {
    if (!this.product || !this.myReview) {
      return;
    }
    this.reviewService.deleteReview(this.product._id).subscribe({
      next: () => {
        this.snackBar.open('Review deleted', 'Close', { duration: 3000 });
        this.loadReviews(this.product!._id);
      },
      error: (error) => {
        console.error('Error deleting review:', error);
        this.snackBar.open('Could not delete your review. Please try again.', 'Dismiss', { duration: 4000 });
      },
    });
  }

  goToLogin(): void {
    this.router.navigate(['/login']);
  }

  openReviewPhoto(photos: string[], index: number): void {
    this.dialog.open(ImageLightboxComponent, {
      panelClass: 'lightbox-dialog-panel',
      maxWidth: '95vw',
      data: { images: photos, startIndex: index, name: 'Review photo' },
    });
  }

  openReviewVideo(videoUrl: string): void {
    this.dialog.open(VideoLightboxComponent, {
      panelClass: 'lightbox-dialog-panel',
      maxWidth: '95vw',
      data: { videoUrl },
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
