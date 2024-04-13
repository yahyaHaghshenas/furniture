import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-orders',
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.css'
})
export class OrdersComponent implements OnInit {

  rating: number = 0;

  constructor(private router: Router) { }

  ngOnInit(): void {
  }

 

  Payment() {
   
    this.router.navigate(['/payment']);
  }

    rateProduct(rating: number): void {
    this.rating = rating;
  }

}
