import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../services/cart.service';
import { AuthService } from '../services/auth.service';
import { CategoryService } from '../services/category.service';
import { FavoriteService } from '../services/favorite.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit {

  cartCount$ = this.cartService.count$;
  favoriteCount$ = this.favoriteService.count$;
  isLoggedIn$ = this.authService.isLoggedIn$;
  isAdmin$ = this.authService.isAdmin$;
  categories: any[] = [];

  constructor(
    private cartService: CartService,
    private favoriteService: FavoriteService,
    private authService: AuthService,
    private categoryService: CategoryService,
    private router: Router,
  ) { }

  ngOnInit(): void {
    this.categoryService.getCategories().subscribe({
      next: (categories) => this.categories = categories,
      error: (error) => console.error('Error loading categories:', error),
    });
  }

  signOut(): void {
    this.authService.logout();
    this.router.navigate(['/products']);
  }
}
