import { Routes } from '@angular/router';
import { AdminComponent } from './pages/admin/admin.component';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { UserComponent } from './pages/user/user.component';
import { authGuard } from './core/guards/auth.guard';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { roleAdminGuard } from './core/guards/role-admin.guard';
import { roleUserGuard } from './core/guards/role-user.guard';
import { noAuthGuard } from './core/guards/no-auth.guard';


export const routes: Routes = [
  {
    path: '', redirectTo: 'login', pathMatch: 'full'
  },
  {
    path: 'login',
    component: LoginComponent,
    canActivate: [noAuthGuard]
  },
  {
    path: 'register',
    component: RegisterComponent,
    canActivate: [noAuthGuard]
  },
  {
    path: 'dashboard',
    component: DashboardComponent,
    // canActivate: [authGuard],
  },
  {
    path: 'user',
    component: UserComponent,
    // canActivate: [roleGuard],
    canActivate: [roleUserGuard],
    data: { roles: 'ROLE_USER' }
  },
  {
    path: 'admin',
    component: AdminComponent,
    // canActivate: [roleGuard],
    canActivate: [roleAdminGuard],
    data: { roles: 'ROLE_ADMIN' }
  },
  { path: '**', redirectTo: 'login' }

];
