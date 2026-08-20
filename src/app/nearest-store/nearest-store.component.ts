import { Component, OnInit } from '@angular/core';

interface IkeaStore {
  name: string;
  address: string;
  distance: number;
}

@Component({
  selector: 'app-nearest-store',
  templateUrl: './nearest-store.component.html',
  styleUrls: ['./nearest-store.component.css']
})
export class NearestStoreComponent implements OnInit {
  stores: IkeaStore[] = [];

  ngOnInit(): void {
    // Get the customer's current location
    navigator.geolocation.getCurrentPosition(position => {
      const customerLocation = {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude
      };

      // Call a service or API to get IKEA store locations
      // Example: This is a mock response, replace it with actual API call
      const ikeaStores: IkeaStore[] = [
        {
          name: 'IKEA Store 1',
          address: 'Address 1',
          distance: this.calculateDistance(customerLocation, { latitude: 40.712776, longitude: -74.005974 }) // Example store location
        },
        {
          name: 'IKEA Store 2',
          address: 'Address 2',
          distance: this.calculateDistance(customerLocation, { latitude: 34.052235, longitude: -118.243683 }) // Example store location
        },
        // Add more stores as needed
      ];

      // Sort stores by distance
      this.stores = ikeaStores.sort((a, b) => a.distance - b.distance);
    });
  }

  calculateDistance(location1: { latitude: number, longitude: number }, location2: { latitude: number, longitude: number }): number {
    // Calculate distance between two locations using Haversine formula or other methods
    // Return distance in kilometers or miles
    // Example implementation: https://stackoverflow.com/questions/27928/calculate-distance-between-two-latitude-longitude-points-haversine-formula
    return 0; // Replace with actual implementation
  }
}
