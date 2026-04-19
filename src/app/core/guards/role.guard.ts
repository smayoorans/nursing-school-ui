import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { UserRole } from '../../models/student.model';

const defaultRouteByRole = (role: UserRole | null): string => {
  if (role === 'Student') {
    return '/student-portal';
  }

  if (role === 'Teacher') {
    return '/teacher-portal';
  }

  return '/dashboard';
};

export const roleGuard = (allowedRoles: UserRole[]): CanActivateFn => {
  return () => {
    const auth = inject(AuthService);
    const router = inject(Router);

    const role = auth.userRole();
    if (!role) {
      return router.createUrlTree(['/login']);
    }

    if (allowedRoles.includes(role)) {
      return true;
    }

    return router.createUrlTree([defaultRouteByRole(role)]);
  };
};
