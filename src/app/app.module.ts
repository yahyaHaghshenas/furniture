import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { LoginComponent } from './login/login.component';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatCardModule } from '@angular/material/card';
import { ProductsComponent } from './products/products.component';
import { MatGridListModule } from '@angular/material/grid-list';
import { HeaderComponent } from './header/header.component';
import { MatMenuModule } from '@angular/material/menu';
import { ProfileComponent } from './profile/profile.component';
import { OrdersComponent } from './orders/orders.component';
import { NearestStoreComponent } from './nearest-store/nearest-store.component';
import { SignupComponent } from './signup/signup.component';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { AdminDashComponent } from './admin-dash/admin-dash.component';
import { GoogleMapsModule } from '@angular/google-maps';
import {MatIconModule} from '@angular/material/icon';
import { PaymentComponent } from './payment/payment.component';
import { OrderComponent } from './order/order.component';
import {MatSidenav, MatSidenavModule} from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { AnalyticReportComponent } from './analytic-report/analytic-report.component';
import { HttpClientModule } from '@angular/common/http';
import { ProductService } from './services/product.service';
import { Product } from './models/product';
import { FormsModule } from '@angular/forms';
import { AddProductComponent } from './admin-dash/add-product/add-product.component';
import { EditProductComponent } from './admin-dash/edit-product/edit-product.component';
import { ConfirmDialogComponent } from './shared/confirm-dialog/confirm-dialog.component';
import { MatDialogModule } from '@angular/material/dialog';
import { CartComponent } from './cart/cart.component';
import { MatBadgeModule } from '@angular/material/badge';
import { MatSnackBarModule } from '@angular/material/snack-bar';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    ProductsComponent,
    HeaderComponent,
    ProfileComponent,
    OrdersComponent,
    NearestStoreComponent,
    SignupComponent,
    AdminDashComponent,
    PaymentComponent,
    OrderComponent,
    AnalyticReportComponent,
    ProductsComponent,
    AddProductComponent,
    EditProductComponent,
    ConfirmDialogComponent,
    CartComponent,

  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    MatInputModule,
    MatButtonModule, 
    BrowserAnimationsModule,
    MatCardModule, 
    MatGridListModule,
    MatMenuModule,
    MatDatepickerModule,
    MatIconModule,
    GoogleMapsModule,
    MatSidenav,
    MatSidenavModule,
    MatListModule,
    HttpClientModule,
    FormsModule,
    MatDialogModule,
    MatBadgeModule,
    MatSnackBarModule
  ],
  providers: [
    ProductService,
    provideAnimationsAsync()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
