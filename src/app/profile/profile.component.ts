import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgForm } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../services/auth.service';
import { LocationService } from '../services/location.service';
import { User } from '../models/user';
import type { ICountry, IState, ICity } from 'country-state-city';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent implements OnInit {

  user: User | null = null;
  loading = true;
  saving = false;
  editMode = false;

  editData = {
    name: '',
    phone: '',
    address: {
      street: '',
      country: '',
      state: '',
      city: '',
      postalCode: '',
    },
  };

  passwordForm = {
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  };

  hideCurrent = true;
  hideNew = true;
  hideConfirmNew = true;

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
    if (!this.authService.getCurrentUser()) {
      this.router.navigate(['/login']);
      return;
    }

    this.countries = await this.locationService.getCountries();
    this.loadingLocations = false;

    this.authService.getProfile().subscribe({
      next: async (user) => {
        this.user = user;
        this.loading = false;
        await this.resetEditData();
      },
      error: () => {
        this.user = this.authService.getCurrentUser();
        this.loading = false;
        this.resetEditData();
      },
    });
  }

  get initials(): string {
    const name = this.user?.name?.trim();
    if (!name) {
      return '?';
    }
    const parts = name.split(/\s+/);
    const first = parts[0]?.[0] || '';
    const last = parts.length > 1 ? parts[parts.length - 1][0] : '';
    return (first + last).toUpperCase();
  }

  get hasSavedAddress(): boolean {
    const address = this.user?.address;
    if (!address) {
      return false;
    }
    return Object.values(address).some(value => !!value && value.trim().length > 0);
  }

  private async resetEditData(): Promise<void> {
    const address = this.user?.address;
    this.editData = {
      name: this.user?.name || '',
      phone: this.user?.phone || '',
      address: {
        street: address?.street || '',
        country: address?.country || '',
        state: address?.state || '',
        city: address?.city || '',
        postalCode: address?.postalCode || '',
      },
    };
    this.passwordForm = { currentPassword: '', newPassword: '', confirmPassword: '' };
    this.hideCurrent = true;
    this.hideNew = true;
    this.hideConfirmNew = true;

    this.selectedCountryIso = '';
    this.selectedStateIso = '';
    this.states = [];
    this.cities = [];
    this.cityDataUnavailable = false;

    if (!address?.country) {
      return;
    }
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
    this.editData.address.state = '';
    this.editData.address.city = '';

    const country = this.countries.find(c => c.isoCode === isoCode);
    this.editData.address.country = country?.name || '';

    this.states = await this.locationService.getStatesOfCountry(isoCode);
    this.cities = this.states.length ? [] : await this.locationService.getCitiesOfCountry(isoCode);

    this.cityDataUnavailable = this.states.length === 0 && this.cities.length === 0;
  }

  async onStateChange(isoCode: string): Promise<void> {
    this.selectedStateIso = isoCode;
    this.editData.address.city = '';

    const state = this.states.find(s => s.isoCode === isoCode);
    this.editData.address.state = state?.name || '';

    this.cities = await this.locationService.getCitiesOfState(this.selectedCountryIso, isoCode);
    this.cityDataUnavailable = this.cities.length === 0;
  }

  startEdit(): void {
    this.resetEditData();
    this.editMode = true;
  }

  cancelEdit(): void {
    this.resetEditData();
    this.editMode = false;
  }

  saveChanges(form: NgForm): void {
    if (form.invalid) {
      return;
    }

    const { currentPassword, newPassword, confirmPassword } = this.passwordForm;
    const isChangingPassword = !!(currentPassword || newPassword || confirmPassword);
    if (isChangingPassword) {
      if (!currentPassword || !newPassword || !confirmPassword) {
        this.snackBar.open('Fill in all three password fields to change your password', 'Close', { duration: 3000 });
        return;
      }
      if (newPassword !== confirmPassword) {
        this.snackBar.open('New passwords do not match', 'Close', { duration: 3000 });
        return;
      }
    }

    const { name, phone, address } = this.editData;
    const hasAddress = Object.values(address).some(value => value.trim().length > 0);

    this.saving = true;
    this.authService.updateProfile({
      name,
      phone: phone.trim() || undefined,
      address: hasAddress ? address : undefined,
      ...(isChangingPassword ? { currentPassword, newPassword } : {}),
    }).subscribe({
      next: async (user) => {
        this.saving = false;
        this.user = user;
        this.editMode = false;
        await this.resetEditData();
        this.snackBar.open('Profile updated', 'Close', { duration: 3000 });
      },
      error: (error) => {
        this.saving = false;
        this.snackBar.open(error.error?.error || 'Failed to update profile', 'Close', { duration: 3000 });
      },
    });
  }
}
