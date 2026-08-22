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
import { AdminDashComponent } from './admin-dash/admin-dash.component';
import { AdminHomeComponent } from './admin-dash/admin-home/admin-home.component';
import {MatIconModule} from '@angular/material/icon';
import { PaymentComponent } from './payment/payment.component';
import { OrderComponent } from './order/order.component';
import {MatSidenav, MatSidenavModule} from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { AuthInterceptor } from './interceptors/auth.interceptor';
import { ProductService } from './services/product.service';
import { Product } from './models/product';
import { FormsModule } from '@angular/forms';
import { AddProductComponent } from './admin-dash/add-product/add-product.component';
import { EditProductComponent } from './admin-dash/edit-product/edit-product.component';
import { CategoriesComponent } from './admin-dash/categories/categories.component';
import { ConfirmDialogComponent } from './shared/confirm-dialog/confirm-dialog.component';
import { ImageLightboxComponent } from './shared/image-lightbox/image-lightbox.component';
import { VideoLightboxComponent } from './shared/video-lightbox/video-lightbox.component';
import { MatDialogModule } from '@angular/material/dialog';
import { CartComponent } from './cart/cart.component';
import { CheckoutComponent } from './checkout/checkout.component';
import { FavoritesComponent } from './favorites/favorites.component';
import { FavoriteButtonComponent } from './shared/favorite-button/favorite-button.component';
import { OrderStatusStepperComponent } from './shared/order-status-stepper/order-status-stepper.component';
import { OrderDetailComponent } from './order-detail/order-detail.component';
import { ManageOrdersComponent } from './admin-dash/manage-orders/manage-orders.component';
import { StarRatingComponent } from './shared/star-rating/star-rating.component';
import { MatBadgeModule } from '@angular/material/badge';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { AdminHeaderComponent } from './shared/admin-header/admin-header.component';
import { DragDropModule } from '@angular/cdk/drag-drop';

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
    AdminHomeComponent,
    PaymentComponent,
    OrderComponent,
    ProductsComponent,
    AddProductComponent,
    EditProductComponent,
    CategoriesComponent,
    ConfirmDialogComponent,
    ImageLightboxComponent,
    VideoLightboxComponent,
    CartComponent,
    CheckoutComponent,
    FavoritesComponent,
    FavoriteButtonComponent,
    OrderStatusStepperComponent,
    OrderDetailComponent,
    ManageOrdersComponent,
    StarRatingComponent,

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
    MatIconModule,
    MatSidenav,
    MatSidenavModule,
    MatListModule,
    HttpClientModule,
    FormsModule,
    MatDialogModule,
    MatBadgeModule,
    MatSnackBarModule,
    MatSelectModule,
    MatButtonToggleModule,
    AdminHeaderComponent,
    DragDropModule
  ],
  providers: [
    ProductService,
    provideAnimationsAsync(),
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
