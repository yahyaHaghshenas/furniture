import { Injectable } from '@angular/core';
import type { ICity, ICountry, IState } from 'country-state-city';

const byName = (a: { name: string }, b: { name: string }) => a.name.localeCompare(b.name);

@Injectable({
  providedIn: 'root'
})
export class LocationService {
  private modulePromise: Promise<typeof import('country-state-city')> | null = null;
  private countries: ICountry[] = [];

  private loadModule(): Promise<typeof import('country-state-city')> {
    if (!this.modulePromise) {
      this.modulePromise = import('country-state-city');
    }
    return this.modulePromise;
  }

  async getCountries(): Promise<ICountry[]> {
    if (this.countries.length) {
      return this.countries;
    }
    const { Country } = await this.loadModule();
    this.countries = Country.getAllCountries().slice().sort(byName);
    return this.countries;
  }

  async getStatesOfCountry(countryIso: string): Promise<IState[]> {
    const { State } = await this.loadModule();
    return State.getStatesOfCountry(countryIso).slice().sort(byName);
  }

  async getCitiesOfState(countryIso: string, stateIso: string): Promise<ICity[]> {
    const { City } = await this.loadModule();
    return City.getCitiesOfState(countryIso, stateIso).slice().sort(byName);
  }

  async getCitiesOfCountry(countryIso: string): Promise<ICity[]> {
    const { City } = await this.loadModule();
    return (City.getCitiesOfCountry(countryIso) || []).slice().sort(byName);
  }
}
