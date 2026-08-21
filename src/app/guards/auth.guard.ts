import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const snackBar = inject(MatSnackBar);

  if (authService.getCurrentUser()) {
    return true;
  }

  snackBar.open('Please sign in to continue', 'Close', { duration: 3000 });
  router.navigate(['/login']);
  return false;
};
