import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { Product } from '../models/product';
import { FavoriteService } from '../services/favorite.service';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-favorites',
  templateUrl: './favorites.component.html',
  styleUrl: './favorites.component.css'
})
export class FavoritesComponent implements OnInit {

  favorites$ = this.favoriteService.favorites$;

  constructor(
    private favoriteService: FavoriteService,
    private cartService: CartService,
    private snackBar: MatSnackBar,
    private router: Router,
  ) { }

  ngOnInit(): void {
    this.favoriteService.refresh();
  }

  addToCart(product: Product): void {
    this.cartService.addItem(product, 1);
    const snackBarRef = this.snackBar.open(`Added "${product.name}" to cart`, 'View Cart', { duration: 3000 });
    snackBarRef.onAction().subscribe(() => this.router.navigate(['/cart']));
  }
}
