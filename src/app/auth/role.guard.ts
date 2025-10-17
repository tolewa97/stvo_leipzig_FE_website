import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { KeycloakService } from './keycloak.service';

export const RoleGuard: CanActivateFn = (route) => {
  const auth = inject(KeycloakService);
  const roles = route.data?.['roles'] as string[] | undefined;
  if (!roles?.length) return true;
  return auth.hasAnyRole(roles);
};
