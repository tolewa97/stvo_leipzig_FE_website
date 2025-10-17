import { Injectable } from '@angular/core';
import Keycloak, { KeycloakInstance } from 'keycloak-js/lib/keycloak';

@Injectable({ providedIn: 'root' })
export class KeycloakService {
  kc!: KeycloakInstance;
  init(config: { url: string; realm: string; clientId: string }) {
    this.kc = new Keycloak(config);
    return this.kc.init({ onLoad: 'check-sso', silentCheckSsoRedirectUri: window.location.origin + '/assets/silent-check-sso.html' });
  }
  login() { return this.kc.login(); }
  logout() { return this.kc.logout(); }
  token() { return this.kc.token; }
  isLoggedIn() { return !!this.kc?.authenticated; }
  roles(): string[] { return this.kc?.realmAccess?.roles ?? []; }
  hasAnyRole(r: string[]) { return r.some(x => this.roles().includes(x)); }
}
