import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { KeycloakService } from '../auth/keycloak.service';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-shell',
  imports: [RouterLink, RouterOutlet, CommonModule],
  template: `
<header class="container flex items-center justify-between py-4">
<a routerLink="/" class="text-xl tracking-wide" style="font-family: var(--font-head);">NightRide MC</a>
<nav class="hidden md:flex gap-4">
<a routerLink="/events" class="hover:opacity-80">Veranstaltungen</a>
<a routerLink="/announcements" class="hover:opacity-80">Ankündigungen</a>
<a routerLink="/members" class="hover:opacity-80">Mitglieder</a>
<a routerLink="/gallery" class="hover:opacity-80">Galerie</a>
<a routerLink="/about" class="hover:opacity-80">Das sind wir</a>
<a routerLink="/contact" class="hover:opacity-80">Kontakt</a>
</nav>
<div class="flex gap-2">
<a class="btn-primary" routerLink="/admin" *ngIf="auth.hasAnyRole(['admin','organizer'])">Admin</a>
<button class="btn-primary" (click)="login()" *ngIf="!auth.isLoggedIn()">Login</button>
<button class="btn-primary" (click)="logout()" *ngIf="auth.isLoggedIn()">Logout</button>
</div>
</header>
<main class="container"><router-outlet /></main>
<footer class="container py-8 opacity-80 flex flex-wrap items-center justify-between gap-4">
<span>© {{year}} NightRide Community</span>
<div class="flex gap-4">
<a href="https://www.instagram.com/stvo_leipzig" target="_blank" rel="noopener">Instagram</a>
<a href="#">YouTube</a>
<a href="#">TikTok</a>
</div>
</footer>
`
})
export class ShellComponent {
  year = new Date().getFullYear();
  constructor(public auth: KeycloakService) { }
  login() { this.auth.login(); }
  logout() { this.auth.logout(); }
}
