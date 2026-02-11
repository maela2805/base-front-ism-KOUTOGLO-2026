import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { SecurityService } from '../services/security.service';

export const isConnectGuard: CanActivateFn = (route, state) => {
  let securityService:SecurityService = inject(SecurityService);
  let router = inject(Router);
  if (!securityService.isAuthentificated()) {
    router.navigate(['/public/login']);
    return false;
  }
  return true;
};