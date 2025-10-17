import { Component, signal } from '@angular/core';
@Component({
  standalone: true,
  selector: 'app-admin-dashboard',
  template: `
<section class="card">
<h2 class="text-xl mb-4">Admin‑Dashboard</h2>
<div class="grid md:grid-cols-2 gap-4">
<div class="card">
<h3 class="font-semibold mb-2">Design anpassen</h3>
<div class="flex flex-col gap-3">
<label class="flex items-center gap-3">Primärfarbe
<input type="color" [value]="primary()" (input)="apply('--color-primary', $any($event.target).value)" />
</label>
<label class="flex items-center gap-3">Schrift Familie
<input class="w-full" type="text" [value]="font()" (change)="apply('--font-ui', $any($event.target).value)" placeholder="Inter, system-ui, sans-serif" />
</label>
</div>
</div>
<div class="card">
<h3 class="font-semibold mb-2">Kurzstatistik</h3>
<p class="text-[color:var(--color-muted)]">Aktive Events: 3 • Unveröffentlichte Posts: 2 • Medien heute: 5</p>
</div>
</div>
</section>
`
})
export class AdminDashboardPage {
  primary = signal('#6b46c1');
  font = signal('Inter, system-ui, sans-serif');
  apply(name: string, val: string) {
    document.documentElement.style.setProperty(name, val);
  }
}
