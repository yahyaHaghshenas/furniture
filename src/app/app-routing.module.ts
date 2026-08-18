import { Component, NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { ProductsComponent } from './products/products.component';
import { ProfileComponent } from './profile/profile.component';
import { OrdersComponent } from './orders/orders.component';
import { NearestStoreComponent } from './nearest-store/nearest-store.component';
import { SignupComponent } from './signup/signup.component';
import { AdminDashComponent } from './admin-dash/admin-dash.component';
import { AddProductComponent } from './admin-dash/add-product/add-product.component';
import { EditProductComponent } from './admin-dash/edit-product/edit-product.component';
import { PaymentComponent } from './payment/payment.component';
import { OrderComponent } from './order/order.component';
import { CartComponent } from './cart/cart.component';
import { AnalyticReportComponent } from './analytic-report/analytic-report.component';

const routes: Routes = [
  { path: '', redirectTo: '/products', pathMatch: 'full' }, // Default route
  { path: 'login', component: LoginComponent },
  { path: 'products', component: ProductsComponent },
  { path: 'profile', component: ProfileComponent },
  { path: 'orders', component: OrdersComponent},
  { path: 'nearest-store', component: NearestStoreComponent},
  { path: 'signup', component: SignupComponent},
  { path: 'admin-dash', component: AdminDashComponent},
  { path: 'admin-dash/add-product', component: AddProductComponent},
  { path: 'admin-dash/edit-product/:id', component: EditProductComponent},
  { path: 'payment', component: PaymentComponent},
  { path: 'order', component: OrderComponent},
  { path: 'cart', component: CartComponent},
  { path: 'analytic-report', component: AnalyticReportComponent},
  { path: 'order/:id', component: OrderComponent },

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }