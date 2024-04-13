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









// import { Component, OnInit, ViewChild } from '@angular/core';
// import { MapInfoWindow, MapMarker, GoogleMap } from '@angular/google-maps';

// @Component({
//   selector: 'app-nearest-store',
//   templateUrl: './nearest-store.component.html',
//   styleUrls: ['./nearest-store.component.css'],
// })
// export class NearestStoreComponent implements OnInit {
// //   ngOnInit(): void {
// //     // Get the customer's current location
// //     navigator.geolocation.getCurrentPosition((position) => {
// //       const customerLocation = {
// //         lat: position.coords.latitude,
// //         lng: position.coords.longitude,
// //       };

// //       // // Get the map element
// //       // const mapElement = document.getElementById("map");
// //       // if (mapElement) {
// //       //   // Initialize the map
// //       //   this.map = new google.maps.Map(mapElement, {
// //       //     center: customerLocation,
// //       //     zoom: 12
// //       //   });

// //       //   // Add marker for the user's location
// //       //   new google.maps.Marker({
// //       //     position: customerLocation,
// //       //     map: this.map,
// //       //     title: "Your Location"
// //       //   });
// //       // } else {
// //       //   console.error("Map element not found");
// //       // }
// //     });
// //   }
// @ViewChild(GoogleMap, { static: false }) map!: GoogleMap;
// @ViewChild(MapInfoWindow, { static: false }) info!: MapInfoWindow;

// zoom: number = 12;
// center: google.maps.LatLngLiteral = {lat: 2.22, lng: 2.22 };

// options: google.maps.MapOptions = {
//   zoomControl: false,
//   scrollwheel: false,
//   disableDoubleClickZoom: true,
//   mapTypeId: 'hybrid',
//   maxZoom: 15,
//   minZoom: 8,
// };
// markers: MapMarker[] = [];
// infoContent = '';

// ngOnInit() {
//   navigator.geolocation.getCurrentPosition((position) => {
//     this.center = {
//       lat: position.coords.latitude,
//       lng: position.coords.longitude,
//     };
//   });
// }

// zoomIn() {
//   if (this.options.maxZoom && this.zoom < this.options.maxZoom) this.zoom++;
// }

// zoomOut() {
//   if (this.options.minZoom && this.zoom > this.options.minZoom) this.zoom--;
// }

// click(event: google.maps.MapMouseEvent) {
//   console.log(event);
// }

// logCenter() {
//   console.log(JSON.stringify(this.map.getCenter()));
// }

// addMarker() {
//   this.markers.push({
//     position: {
//       lat: this.center.lat + ((Math.random() - 0.5) * 2) / 10,
//       lng: this.center.lng + ((Math.random() - 0.5) * 2) / 10,
//     },
//     label: {
//       color: 'red',
//       text: 'Marker label ' + (this.markers.length + 1),
//     },
//     title: 'Marker title ' + (this.markers.length + 1),
    
//     info: 'Marker info ' + (this.markers.length + 1),
//     options: {
//       animation: google.maps.Animation.BOUNCE,
//     },
//   });
// }

// openInfo(marker: MapMarker, content: string) {
//   this.infoContent = content;
//   this.info.open(marker);
// }
// }
