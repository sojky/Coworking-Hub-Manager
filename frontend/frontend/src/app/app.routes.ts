import { Routes } from '@angular/router';
import { adminGuard } from './guards/admin.guard';
import { managerGuard } from './guards/manager.guard';
import { memberGuard } from './guards/member.guard';
import { AdminLoginGuard } from './guards/admin-login.guard';
import { AdminSpacesComponent } from './components/Admin/admin-spaces-component/admin-spaces-component';
import { AdminStatsComponent } from './components/Admin/admin-stats-component/admin-stats-component';
import { AdminUsersComponent } from './components/Admin/admin-users-component/admin-users-component';
import { HomeAdminComponent } from './components/Admin/home-admin-component/home-admin-component';
import { LoginAdminComponent } from './components/Admin/login-admin-component/login-admin-component';
import { DetailsComponent } from './components/Authentication/details-component/details-component';
import { HomeComponent } from './components/Authentication/home-component/home-component';
import { LoginComponent } from './components/Authentication/login-component/login-component';
import { PasswordResetComponent } from './components/Authentication/password-reset-component/password-reset-component';
import { RegistrationComponent } from './components/Authentication/registration-component/registration-component';
import { RequestResetComponent } from './components/Authentication/request-reset-component/request-reset-component';
import { AddSpaceComponent } from './components/Manager/add-space-component/add-space-component';
import { HomeManagerComponent } from './components/Manager/home-manager-component/home-manager-component';
import { ManagerCalendarComponent } from './components/Manager/manager-calendar-component/manager-calendar-component';
import { ManagerProfileComponent } from './components/Manager/manager-profile-component/manager-profile-component';
import { ManagerReservationsComponent } from './components/Manager/manager-reservations-component/manager-reservations-component';
import { ReportComponent } from './components/Manager/report-component/report-component';
import { HomeMemberComponent } from './components/Member/home-member-component/home-member-component';
import { ProfileComponent } from './components/Member/profile-component/profile-component';
import { SearchComponent } from './components/Member/search-component/search-component';
import { SpaceDetailsComponent } from './components/Member/space-details-component/space-details-component';
import { AuthGuard } from './guards/auth.guard';


export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'login', component: LoginComponent, canActivate: [AuthGuard] },
    { path: 'loginAdmin', component: LoginAdminComponent, canActivate: [AdminLoginGuard] },
    { path: 'registration', component: RegistrationComponent },
    { path: 'requestReset', component: RequestResetComponent },
    { path: 'resetPassword/:token', component: PasswordResetComponent },
    {path: 'details/:_id', component: DetailsComponent},
    { path: 'member/home', component: HomeMemberComponent, canActivate: [memberGuard],
        children: [
            { path: 'profile', component: ProfileComponent },
            { path: 'search',  component: SearchComponent },
            { path: 'spaces/:id', component: SpaceDetailsComponent}
        ]
     },
    { path: 'manager/home', component: HomeManagerComponent, canActivate: [managerGuard],
        children:[
            {path: 'profile', component:ManagerProfileComponent},
            {path: 'addSpace', component: AddSpaceComponent},
            {path: 'reservations', component: ManagerReservationsComponent},
            {path: 'calendar', component: ManagerCalendarComponent},
            { path: 'reports', component: ReportComponent}

        ]
    },
    {path: 'admin/home', component: HomeAdminComponent, canActivate: [adminGuard],
        children: [
            { path: 'users',  component: AdminUsersComponent  },
            { path: 'spaces', component: AdminSpacesComponent },
            { path: 'stats',  component: AdminStatsComponent  },
        ]
    }
];
