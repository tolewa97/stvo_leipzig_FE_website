import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
<section class="card max-w-3xl mx-auto">
<h2 class="text-xl mb-4">Event erstellen</h2>
<form [formGroup]="form" class="grid gap-4">
<div class="grid md:grid-cols-2 gap-4">
<div>
<label class="block mb-1">Titel</label>
<input class="w-full rounded-xl bg-transparent border p-2" formControlName="title" />
</div>
<div>
<label class="block mb-1">Kategorie</label>
<select class="w-full rounded-xl bg-transparent border p-2" formControlName="kind">
<option value="tour">Tour</option>
<option value="stammtisch">Stammtisch</option>
<option value="track">Track</option>
</select>
</div>
</div>
<div class="grid md:grid-cols-2 gap-4">
<div>
<label class="block mb-1">Start</label>
<input type="datetime-local" class="w-full rounded-xl bg-transparent border p-2" formControlName="start" />
</div>
<div>
<label class="block mb-1">Ende (optional)</label>
<input type="datetime-local" class="w-full rounded-xl bg-transparent border p-2" formControlName="end" />
</div>
</div>
<div>
<label class="block mb-1">Ort</label>
<input class="w-full rounded-xl bg-transparent border p-2" formControlName="location" />
</div>
<div>
<label class="block mb-1">Beschreibung</label>
<textarea rows="6" class="w-full rounded-xl bg-transparent border p-2" formControlName="desc"></textarea>
</div>
<div class="flex gap-2">
<button class="btn-primary" type="button" (click)="save()">Speichern</button>
<button class="px-3 py-2 rounded-xl border" type="button">Vorschau</button>
<button class="px-3 py-2 rounded-xl border" type="button">Veröffentlichen</button>
</div>
</form>
</section>
`
})
export class EventEditorPage {
  fb = inject(FormBuilder);
  form = this.fb.group({
    title: [''
      , Validators.required],
    kind: ['tour', Validators.required],
    start: [''
      , Validators.required],
    end: [''],
    location: [''
      , Validators.required],
    desc: [''
      , Validators.required]
  });
  save() { /* TODO: POST/PUT /events */ }
}
