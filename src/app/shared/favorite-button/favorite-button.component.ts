import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Product } from '../../models/product';
import { FavoriteService } from '../../services/favorite.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-favorite-button',
  templateUrl: './favorite-button.component.html',
  styleUrl: './favorite-button.component.css'
})
export class FavoriteButtonComponent {
  @Input() product!: Product;

  favoriteIds$ = this.favoriteService.favoriteIds$;
  justToggled = false;

  constructor(
    private favoriteService: FavoriteService,
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar,
  ) { }

  onClick(event: Event): void {
    event.stopPropagation();
    event.preventDefault();

    if (!this.authService.getCurrentUser()) {
      this.snackBar.open('Sign in to save favorites', 'Close', { duration: 3000 });
      this.router.navigate(['/login']);
      return;
    }

    this.favoriteService.toggle(this.product);
    this.justToggled = true;
    setTimeout(() => this.justToggled = false, 300);
  }
}
