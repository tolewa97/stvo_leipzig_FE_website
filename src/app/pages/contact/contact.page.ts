import { Component } from '@angular/core';
@Component({
  standalone: true, template: `
<section class="card">
<h1 class="text-2xl mb-2">Kontakt</h1>
<p class="mb-4 text-[color:var(--color-muted)]">
Für Anliegen, Fragen oder Kooperationen wende dich bitte an unseren
<a class="underline hover:opacity-80" href="https://www.instagram.com/stvo_leipzig" target="_blank" rel="noopener">Instagram‑Account</a>
und sende uns dort eine Direkt‑Nachricht.
</p>
<a class="btn-primary" href="https://www.instagram.com/stvo_leipzig" target="_blank" rel="noopener">Zu Instagram</a>
</section>` })
export class ContactPage { }
