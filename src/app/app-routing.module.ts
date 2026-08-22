import { Component, NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { ProductsComponent } from './products/products.component';
import { ProfileComponent } from './profile/profile.component';
import { OrdersComponent } from './orders/orders.component';
import { NearestStoreComponent } from './nearest-store/nearest-store.component';
import { SignupComponent } from './signup/signup.component';
import { AdminDashComponent } from './admin-dash/admin-dash.component';
import { AdminHomeComponent } from './admin-dash/admin-home/admin-home.component';
import { AddProductComponent } from './admin-dash/add-product/add-product.component';
import { EditProductComponent } from './admin-dash/edit-product/edit-product.component';
import { CategoriesComponent } from './admin-dash/categories/categories.component';
import { ManageOrdersComponent } from './admin-dash/manage-orders/manage-orders.component';
import { OrderDetailComponent } from './order-detail/order-detail.component';
import { PaymentComponent } from './payment/payment.component';
import { OrderComponent } from './order/order.component';
import { CartComponent } from './cart/cart.component';
import { CheckoutComponent } from './checkout/checkout.component';
import { FavoritesComponent } from './favorites/favorites.component';
import { adminGuard } from './guards/admin.guard';
import { authGuard } from './guards/auth.guard';

const routes: Routes = [
  { path: '', redirectTo: '/products', pathMatch: 'full' }, // Default route
  { path: 'login', component: LoginComponent },
  { path: 'products', component: ProductsComponent },
  { path: 'profile', component: ProfileComponent },
  { path: 'orders', component: OrdersComponent, canActivate: [authGuard]},
  { path: 'orders/:id', component: OrderDetailComponent, canActivate: [authGuard]},
  { path: 'nearest-store', component: NearestStoreComponent},
  { path: 'signup', component: SignupComponent},
  { path: 'admin-dash', component: AdminHomeComponent, canActivate: [adminGuard]},
  { path: 'admin-dash/products', component: AdminDashComponent, canActivate: [adminGuard]},
  { path: 'admin-dash/add-product', component: AddProductComponent, canActivate: [adminGuard]},
  { path: 'admin-dash/edit-product/:id', component: EditProductComponent, canActivate: [adminGuard]},
  { path: 'admin-dash/categories', component: CategoriesComponent, canActivate: [adminGuard]},
  { path: 'admin-dash/orders', component: ManageOrdersComponent, canActivate: [adminGuard]},
  { path: 'checkout', component: CheckoutComponent, canActivate: [authGuard]},
  { path: 'payment', component: PaymentComponent, canActivate: [authGuard]},
  { path: 'order', component: OrderComponent},
  { path: 'cart', component: CartComponent},
  { path: 'favorites', component: FavoritesComponent, canActivate: [authGuard]},
  { path: 'analytic-report', loadChildren: () => import('./analytic-report/analytic-report.module').then(m => m.AnalyticReportModule) },
  { path: 'order/:id', component: OrderComponent },

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }