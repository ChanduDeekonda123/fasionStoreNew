import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const canActivateGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const isLogging = !!localStorage.getItem('userId');
  if(isLogging){
    return true;
  }
  router.navigate(['/login']);
  return false;
};
