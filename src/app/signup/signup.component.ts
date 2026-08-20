import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgForm } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../services/auth.service';
import { LocationService } from '../services/location.service';
import type { ICountry, IState, ICity } from 'country-state-city';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css'
})
export class SignupComponent implements OnInit {

  signupData = {
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    address: {
      street: '',
      country: '',
      state: '',
      city: '',
      postalCode: '',
    },
  };

  hidePassword = true;
  hideConfirm = true;

  countries: ICountry[] = [];
  states: IState[] = [];
  cities: ICity[] = [];

  selectedCountryIso = '';
  selectedStateIso = '';

  loadingLocations = true;
  cityDataUnavailable = false;

  constructor(
    private router: Router,
    private authService: AuthService,
    private locationService: LocationService,
    private snackBar: MatSnackBar,
  ) { }

  async ngOnInit(): Promise<void> {
    this.countries = await this.locationService.getCountries();
    this.loadingLocations = false;
  }

  async onCountryChange(isoCode: string): Promise<void> {
    this.selectedCountryIso = isoCode;
    this.selectedStateIso = '';
    this.signupData.address.state = '';
    this.signupData.address.city = '';

    const country = this.countries.find(c => c.isoCode === isoCode);
    this.signupData.address.country = country?.name || '';

    this.states = await this.locationService.getStatesOfCountry(isoCode);
    this.cities = this.states.length ? [] : await this.locationService.getCitiesOfCountry(isoCode);

    this.cityDataUnavailable = this.states.length === 0 && this.cities.length === 0;
  }

  async onStateChange(isoCode: string): Promise<void> {
    this.selectedStateIso = isoCode;
    this.signupData.address.city = '';

    const state = this.states.find(s => s.isoCode === isoCode);
    this.signupData.address.state = state?.name || '';

    this.cities = await this.locationService.getCitiesOfState(this.selectedCountryIso, isoCode);
    this.cityDataUnavailable = this.cities.length === 0;
  }

  signup(form: NgForm): void {
    if (form.invalid) {
      return;
    }
    if (this.signupData.password !== this.signupData.confirmPassword) {
      this.snackBar.open('Passwords do not match', 'Close', { duration: 3000 });
      return;
    }
    const { name, email, password, phone, address } = this.signupData;
    const hasAddress = Object.values(address).some(value => value.trim().length > 0);
    this.authService.register({
      name,
      email,
      password,
      phone: phone.trim() || undefined,
      address: hasAddress ? address : undefined,
    }).subscribe({
      next: () => {
        this.router.navigate(['/products']);
      },
      error: (error) => {
        this.snackBar.open(error.error?.error || 'Signup failed', 'Close', { duration: 3000 });
      },
    });
  }

  signin() {
    this.router.navigate(['/login']);
  }
}
