import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgForm } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CartService } from '../services/cart.service';
import { AuthService } from '../services/auth.service';
import { LocationService } from '../services/location.service';
import { CheckoutService } from '../services/checkout.service';
import { Address } from '../models/user';
import { FulfillmentDetails, FulfillmentMethod, TimeWindow } from '../models/fulfillment';
import { STORE_BRANCHES } from './store-branches';
import type { ICountry, IState, ICity } from 'country-state-city';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.css'
})
export class CheckoutComponent implements OnInit {

  items$ = this.cartService.items$;
  total$ = this.cartService.total$;

  method: FulfillmentMethod = 'delivery';
  scheduledDate = '';
  minDate = '';
  timeWindow: TimeWindow | '' = '';
  instructions = '';

  address = {
    street: '',
    country: '',
    state: '',
    city: '',
    postalCode: '',
  };
  phone = '';

  storeBranches = STORE_BRANCHES;
  selectedBranchIndex: number | null = null;

  countries: ICountry[] = [];
  states: IState[] = [];
  cities: ICity[] = [];
  selectedCountryIso = '';
  selectedStateIso = '';
  loadingLocations = true;
  cityDataUnavailable = false;

  constructor(
    private router: Router,
    private cartService: CartService,
    private authService: AuthService,
    private locationService: LocationService,
    private checkoutService: CheckoutService,
    private snackBar: MatSnackBar,
  ) { }

  async ngOnInit(): Promise<void> {
    if (!this.cartService.getItems().length) {
      this.router.navigate(['/cart']);
      return;
    }

    const today = new Date();
    this.minDate = today.toISOString().split('T')[0];
    this.scheduledDate = this.minDate;

    this.countries = await this.locationService.getCountries();
    this.loadingLocations = false;

    const user = this.authService.getCurrentUser();
    this.phone = user?.phone || '';
    await this.prefillAddress(user?.address);
  }

  private async prefillAddress(address?: Address): Promise<void> {
    if (!address?.country) {
      return;
    }

    this.address = {
      street: address.street || '',
      country: address.country || '',
      state: address.state || '',
      city: address.city || '',
      postalCode: address.postalCode || '',
    };

    const country = this.countries.find(c => c.name === address.country);
    if (!country) {
      return;
    }
    this.selectedCountryIso = country.isoCode;
    this.states = await this.locationService.getStatesOfCountry(country.isoCode);

    if (this.states.length) {
      const state = address.state ? this.states.find(s => s.name === address.state) : undefined;
      if (state) {
        this.selectedStateIso = state.isoCode;
        this.cities = await this.locationService.getCitiesOfState(country.isoCode, state.isoCode);
      }
    } else {
      this.cities = await this.locationService.getCitiesOfCountry(country.isoCode);
    }

    this.cityDataUnavailable = this.states.length === 0 && this.cities.length === 0;
  }

  async onCountryChange(isoCode: string): Promise<void> {
    this.selectedCountryIso = isoCode;
    this.selectedStateIso = '';
    this.address.state = '';
    this.address.city = '';

    const country = this.countries.find(c => c.isoCode === isoCode);
    this.address.country = country?.name || '';

    this.states = await this.locationService.getStatesOfCountry(isoCode);
    this.cities = this.states.length ? [] : await this.locationService.getCitiesOfCountry(isoCode);

    this.cityDataUnavailable = this.states.length === 0 && this.cities.length === 0;
  }

  async onStateChange(isoCode: string): Promise<void> {
    this.selectedStateIso = isoCode;
    this.address.city = '';

    const state = this.states.find(s => s.isoCode === isoCode);
    this.address.state = state?.name || '';

    this.cities = await this.locationService.getCitiesOfState(this.selectedCountryIso, isoCode);
    this.cityDataUnavailable = this.cities.length === 0;
  }

  get isDelivery(): boolean {
    return this.method === 'delivery';
  }

  continueToPayment(form: NgForm): void {
    if (form.invalid) {
      return;
    }
    if (!this.isDelivery && this.selectedBranchIndex === null) {
      this.snackBar.open('Choose a pickup location', 'Close', { duration: 3000 });
      return;
    }

    const details: FulfillmentDetails = {
      method: this.method,
      scheduledDate: this.scheduledDate,
      timeWindow: this.timeWindow as TimeWindow,
      address: this.isDelivery ? this.address : null,
      phone: this.isDelivery ? (this.phone.trim() || null) : null,
      pickupLocation: !this.isDelivery && this.selectedBranchIndex !== null ? this.storeBranches[this.selectedBranchIndex] : null,
      instructions: this.instructions.trim() || null,
    };

    this.checkoutService.setDetails(details);
    this.router.navigate(['/payment']);
  }

  cancel(): void {
    this.router.navigate(['/cart']);
  }
}
