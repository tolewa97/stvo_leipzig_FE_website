import { Injectable } from '@angular/core';
import Keycloak, { KeycloakInitOptions } from 'keycloak-js';

@Injectable({ providedIn: 'root' })
export class KeycloakService {
  private kc!: Keycloak;

  init(config: { url: string; realm: string; clientId: string }) {
    this.kc = new Keycloak(config);

    const options: KeycloakInitOptions = {
      onLoad: 'check-sso',
      silentCheckSsoRedirectUri: `${window.location.origin}/assets/silent-check-sso.html`,
      // optional, falls das Iframe-Check in SPAs Probleme macht:
      // checkLoginIframe: false,
    };

    return this.kc.init(options);
  }

  login() { return this.kc.login(); }
  logout() { return this.kc.logout(); }
  token() { return this.kc.token; }
  isLoggedIn() { return !!this.kc?.authenticated; }
  roles(): string[] { return this.kc?.realmAccess?.roles ?? []; }
  hasAnyRole(r: string[]) { return r.some(x => this.roles().includes(x)); }
}
