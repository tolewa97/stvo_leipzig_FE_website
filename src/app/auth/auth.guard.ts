import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { KeycloakService } from './keycloak.service';

export const AuthGuard: CanActivateFn = () => {
  const auth = inject(KeycloakService);
  if (auth.isLoggedIn()) return true;
  auth.login();
  return false;
};
