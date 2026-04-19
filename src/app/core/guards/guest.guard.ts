import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const guestGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (!auth.isAuthenticated()) {
    return true;
  }

  if (auth.userRole() === 'Student') {
    return router.createUrlTree(['/student-portal']);
  }

  if (auth.userRole() === 'Teacher') {
    return router.createUrlTree(['/teacher-portal']);
  }

  return router.createUrlTree(['/dashboard']);
};
