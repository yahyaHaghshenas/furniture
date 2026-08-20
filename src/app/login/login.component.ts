import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { NgForm } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../services/auth.service';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent implements OnInit, AfterViewInit {

  credentials = { email: '', password: '' };
  hide = true;

  @ViewChild('googleButtonRef', { static: false }) googleButtonRef!: ElementRef;

  constructor(
    private router: Router,
    private authService: AuthService,
    private snackBar: MatSnackBar,
  ) { }

  ngOnInit(): void {
  }

  ngAfterViewInit(): void {
    this.loadGoogleScript().then(() => this.renderGoogleButton());
  }

  private loadGoogleScript(): Promise<void> {
    return new Promise((resolve) => {
      if (window.google) {
        resolve();
        return;
      }
      const script = document.createElement('script');
      script.src = 'https://accounts.google.com/gsi/client';
      script.onload = () => resolve();
      document.body.appendChild(script);
    });
  }

  private renderGoogleButton(): void {
    window.google.accounts.id.initialize({
      client_id: environment.googleClientId,
      callback: (response: any) => this.handleGoogleCredential(response),
    });
    window.google.accounts.id.renderButton(this.googleButtonRef.nativeElement, {
      theme: 'outline',
      size: 'large',
      width: 300,
    });
  }

  private handleGoogleCredential(response: any): void {
    this.authService.loginWithGoogle(response.credential).subscribe({
      next: () => {
        this.router.navigate([this.authService.isAdmin() ? '/admin-dash' : '/products']);
      },
      error: (error) => {
        this.snackBar.open(error.error?.error || 'Google sign-in failed', 'Close', { duration: 3000 });
      },
    });
  }

  login(form: NgForm): void {
    if (form.invalid) {
      return;
    }
    this.authService.login(this.credentials.email, this.credentials.password).subscribe({
      next: () => {
        this.router.navigate([this.authService.isAdmin() ? '/admin-dash' : '/products']);
      },
      error: (error) => {
        this.snackBar.open(error.error?.error || 'Login failed', 'Close', { duration: 3000 });
      },
    });
  }

  signup(){
    this.router.navigate(['/signup']);
  }

}
