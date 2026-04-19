import { Routes } from '@angular/router';
import { ShellLayoutComponent } from './layout/shell-layout.component';
import { DashboardPageComponent } from './features/dashboard/dashboard-page.component';
import { StudentsListPageComponent } from './features/students/students-list-page.component';
import { StudentFormPageComponent } from './features/students/student-form-page.component';
import { StudentDetailsPageComponent } from './features/students/student-details-page.component';
import { StaffListPageComponent } from './features/staff/staff-list-page.component';
import { StaffFormPageComponent } from './features/staff/staff-form-page.component';
import { StaffDetailsPageComponent } from './features/staff/staff-details-page.component';
import { FeesOverviewPageComponent } from './features/fees/fees-overview-page.component';
import { FeeDetailsPageComponent } from './features/fees/fee-details-page.component';
import { StudentFeesPageComponent } from './features/fees/student-fees-page.component';
import { ResultsDashboardPageComponent } from './features/results/results-dashboard-page.component';
import { StudentResultsPageComponent } from './features/results/student-results-page.component';
import { OnlineExamListPageComponent } from './features/online-exams/online-exam-list-page.component';
import { OnlineExamFormPageComponent } from './features/online-exams/online-exam-form-page.component';
import { OnlineExamDetailsPageComponent } from './features/online-exams/online-exam-details-page.component';
import { OnlineExamTakePageComponent } from './features/online-exams/online-exam-take-page.component';
import { MaterialsListPageComponent } from './features/materials/materials-list-page.component';
import { MaterialFormPageComponent } from './features/materials/material-form-page.component';
import { ProfilePageComponent } from './features/profile/profile-page.component';
import { LoginPageComponent } from './features/auth/login-page.component';
import { TeacherSignupPageComponent } from './features/auth/teacher-signup-page.component';
import { StudentPortalPageComponent } from './features/student-portal/student-portal-page.component';
import { TeacherPortalPageComponent } from './features/teacher-portal/teacher-portal-page.component';
import { authGuard } from './core/guards/auth.guard';
import { guestGuard } from './core/guards/guest.guard';
import { studentOnlyGuard } from './core/guards/student-only.guard';
import { homeRedirectGuard } from './core/guards/home-redirect.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  { path: 'login', component: LoginPageComponent, canActivate: [guestGuard] },
  { path: 'register-teacher', component: TeacherSignupPageComponent, canActivate: [guestGuard] },
  {
    path: '',
    component: ShellLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', component: DashboardPageComponent, pathMatch: 'full', canActivate: [homeRedirectGuard] },
      { path: 'student-portal', component: StudentPortalPageComponent, canActivate: [studentOnlyGuard] },
      { path: 'my-fees', component: StudentFeesPageComponent, canActivate: [studentOnlyGuard] },
      { path: 'teacher-portal', component: TeacherPortalPageComponent, canActivate: [roleGuard(['Teacher'])] },
      { path: 'dashboard', component: DashboardPageComponent, canActivate: [roleGuard(['Admin', 'Staff'])] },
      { path: 'students', component: StudentsListPageComponent, canActivate: [roleGuard(['Admin', 'Staff', 'Teacher'])] },
      { path: 'students/new', component: StudentFormPageComponent, canActivate: [roleGuard(['Admin', 'Staff'])] },
      { path: 'students/:id', component: StudentDetailsPageComponent, canActivate: [roleGuard(['Admin', 'Staff', 'Teacher'])] },
      { path: 'students/:id/edit', component: StudentFormPageComponent, canActivate: [roleGuard(['Admin', 'Staff'])] },
      { path: 'staff', component: StaffListPageComponent, canActivate: [roleGuard(['Admin'])] },
      { path: 'staff/new', component: StaffFormPageComponent, canActivate: [roleGuard(['Admin'])] },
      { path: 'staff/:id', component: StaffDetailsPageComponent, canActivate: [roleGuard(['Admin'])] },
      { path: 'staff/:id/edit', component: StaffFormPageComponent, canActivate: [roleGuard(['Admin'])] },
      { path: 'fees', component: FeesOverviewPageComponent, canActivate: [roleGuard(['Admin', 'Staff'])] },
      { path: 'fees/:studentId', component: FeeDetailsPageComponent, canActivate: [roleGuard(['Admin', 'Staff'])] },
      { path: 'results', component: ResultsDashboardPageComponent, canActivate: [roleGuard(['Admin', 'Teacher'])] },
      { path: 'results/:studentId', component: StudentResultsPageComponent, canActivate: [roleGuard(['Admin', 'Teacher', 'Student'])] },
      { path: 'online-exams', component: OnlineExamListPageComponent, canActivate: [roleGuard(['Admin', 'Teacher', 'Student'])] },
      { path: 'online-exams/new', component: OnlineExamFormPageComponent, canActivate: [roleGuard(['Admin', 'Teacher'])] },
      { path: 'online-exams/:id', component: OnlineExamDetailsPageComponent, canActivate: [roleGuard(['Admin', 'Teacher', 'Student'])] },
      { path: 'online-exams/:id/take', component: OnlineExamTakePageComponent, canActivate: [roleGuard(['Student'])] },
      { path: 'materials', component: MaterialsListPageComponent, canActivate: [roleGuard(['Admin', 'Teacher', 'Student', 'Staff'])] },
      { path: 'materials/new', component: MaterialFormPageComponent, canActivate: [roleGuard(['Admin', 'Teacher'])] },
      { path: 'profile', component: ProfilePageComponent }
    ]
  },
  { path: '**', redirectTo: 'login' }
];
