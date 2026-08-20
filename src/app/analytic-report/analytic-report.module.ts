import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { AnalyticReportComponent } from './analytic-report.component';
import { adminGuard } from '../guards/admin.guard';
import { AdminHeaderComponent } from '../shared/admin-header/admin-header.component';

const routes: Routes = [
  { path: '', component: AnalyticReportComponent, canActivate: [adminGuard] },
];

@NgModule({
  declarations: [
    AnalyticReportComponent,
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    AdminHeaderComponent,
  ],
})
export class AnalyticReportModule { }
