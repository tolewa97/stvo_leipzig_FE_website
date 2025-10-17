import { Component, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../shared/data/api.service';
import { KeycloakService } from '../../auth/keycloak.service';

interface RideEvent { id: string; title: string; start: number; location: string; kind: 'tour' | 'stammtisch' | 'track'; desc: string; attendees?: { userId: string; status: string }[] }
@Component({
  standalone: true,
  imports: [CommonModule],
  template: `
<section class="grid md:grid-cols-2 gap-4">
<article class="card" *ngFor="let e of events()">
<header class="mb-1 text-sm text-[color:var(--color-muted)]">{{ e.start | date:'EEE, dd.MM.yyyy HH:mm' }} • {{ e.location }}</header>
<h3 class="text-xl font-semibold mb-2">{{ e.title }}</h3>
<p class="opacity-80 mb-3">{{ e.desc }}</p>
<div class="flex gap-2">
<button class="px-3 py-2 rounded-xl border" [disabled]="!canRSVP()" (click)="setStatus(e,'going')">Ich komme</button>
<button class="px-3 py-2 rounded-xl border" [disabled]="!canRSVP()" (click)="setStatus(e,'maybe')">Vielleicht</button>
<button class="px-3 py-2 rounded-xl border" [disabled]="!canRSVP()" (click)="setStatus(e,'no')">Absagen</button>
</div>
</article>
</section>` })
export class EventsPage {
  private api = inject(ApiService);
  private auth = inject(KeycloakService);
  events = signal<RideEvent[]>([{ id: 'e1', title: 'Frühjahrstour', start: Date.now(), location: 'Leipzig', kind: 'tour', desc: 'Runde ums Umland' }]);
  canRSVP = () => this.auth.isLoggedIn();
  setStatus(e: RideEvent, status: 'going' | 'maybe' | 'no') {
    const uid = (this.auth as any)?.kc?.subject || 'u1';
    this.api.attend(e.id, uid, status).subscribe();
  }
}
