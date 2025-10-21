import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { importProvidersFrom } from '@angular/core';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { routes } from './app/app.routes';
import { ShellComponent } from './app/layout/shell.component';
import { KeycloakService } from './app/auth/keycloak.service';
import { environment } from './environments/environments';
import { AuthTokenInterceptor } from './app/auth/auth-token.interceptor';

(async () => {
  const kc = new KeycloakService();
  await kc.init(environment.keycloak);
  await bootstrapApplication(ShellComponent, {
    providers: [
      provideRouter(routes),
      importProvidersFrom(HttpClientModule),
      { provide: KeycloakService, useValue: kc },
      { provide: HTTP_INTERCEPTORS, multi: true, useClass: AuthTokenInterceptor }
    ]
  });
})();
const prefersDark = matchMedia('(prefers-color-scheme: dark)').matches;
document.documentElement.classList.toggle('dark', prefersDark);
