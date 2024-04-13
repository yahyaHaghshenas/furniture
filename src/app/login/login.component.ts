import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent implements OnInit {

  constructor(private router: Router) { }

  ngOnInit(): void {
  }

  hide = true;

  order() {
   
    this.router.navigate(['/order']);
  }

  signup(){
    this.router.navigate(['/signup']);
  }

  dash(){
    this.router.navigate(['/admin-dash']);
  }


}