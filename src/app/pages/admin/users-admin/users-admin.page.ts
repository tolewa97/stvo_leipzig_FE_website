import { Component, computed, inject, signal } from '@angular/core';
import { ApiService } from '../../../shared/data/api.service';
import { AsyncPipe, NgFor } from '@angular/common';
interface Member {
  id: string; name: string;
  role: 'member' | 'organizer' | 'admin'; bike?: string; city?: string
}
@Component({
  standalone: true,
  imports: [NgFor, AsyncPipe],
  selector: 'app-users-admin',
  template: `
<section class="card">
<h2 class="text-xl mb-4">Benutzer & Rollen</h2>
<div class="flex gap-2 mb-4">
<button class="px-3 py-2 rounded-xl border" [class.bg-white 10]="filter()==='all'" (click)="filter.set('all')">Alle</button>
<button class="px-3 py-2 rounded-xl border" [class.bg-white 10]="filter()==='member'" (click)="filter.set('member')">Member</button>
<button class="px-3 py-2 rounded-xl border" [class.bg-white 10]="filter()==='organizer'" (click)="filter.set('organizer')">Organizer</button>
<button class="px-3 py-2 rounded-xl border" [class.bg-white 10]="filter()==='admin'" (click)="filter.set('admin')">Admin</button>
</div>
<div class="overflow-x-auto">
<table class="w-full text-left">
<thead class="text-[color:var(--color-muted)]">
<tr>
<th class="py-2">Name</th>
<th>Rolle</th>
<th>Bike</th>
<th>Stadt</th>
<th class="text-right">Aktionen</th>
</tr>
</thead>
<tbody>
<tr *ngFor="let m of filtered()" class="border-t border-
[color:var(--color-border)]">
<td class="py-2">{{m.name}}</td><td>{{m.role}}</td>
<td>{{m.bike || '—'}}</td>
<td>{{m.city || '—'}}</td>
<td class="text-right">
<div class="inline-flex gap-2">
<button class="px-3 py-1 rounded-xl border" (click)="changeRole(m, 'member')">→ Member</button>
<button class="px-3 py-1 rounded-xl border" (click)="changeRole(m, 'organizer')">→ Organizer</button>
<button class="px-3 py-1 rounded-xl border" (click)="changeRole(m, 'admin')">→ Admin</button>
</div>
</td>
</tr>
</tbody>
</table>
</div>
</section>
`
})
export class UsersAdminPage {
  private api = inject(ApiService);
  members = signal<Member[]>([{
    id: 'u1', name: 'Tom', role: 'admin',
    bike: 'Yamaha', city: 'Leipzig'
  }]);
  filter = signal<'all' | 'member' | 'organizer' | 'admin'>('all');
  filtered = computed(() => this.members().filter(m =>
    this.filter() === 'all' ? true : m.role === this.filter()));
  changeRole(m: Member, role: Member['role']) {
    // TODO: PATCH /members/:id und Keycloak‑Rollen zuweisen
    this.members.set(this.members().map(x => x.id === m.id ? { ...x, role } :
      x));
  }
}
