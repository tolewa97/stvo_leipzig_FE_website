import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { NgIf } from '@angular/common';
@Component({
  standalone: true,
  imports: [ReactiveFormsModule, NgIf],
  template: `
<section class="card max-w-3xl mx-auto">
  <h2 class="text-xl mb-4">Beitrag erstellen</h2>
  <form [formGroup]="form" class="grid gap-4">
    <div>
      <label class="block mb-1">Typ</label>
      <select class="w-full rounded-xl bg-transparent border p-2"
formControlName="type">
      <option value="news">News</option>
      <option value="announce">Ankündigung</option>
    </select>
  </div>
  <div>
    <label class="block mb-1">Titel</label>
    <input class="w-full rounded-xl bg-transparent border p-2"
formControlName="title" />
    </div>
    <div>
      <label class="block mb-1">Tags (Komma‑getrennt)</label>
      <input class="w-full rounded-xl bg-transparent border p-2"
formControlName="tags" />
    </div>
    <div>
<label class="block mb-1">Text</label>
<textarea rows="6" class="w-full rounded-xl bg-transparent border p-2" formControlName="body"></textarea>
</div>
<div class="flex gap-2">
<button class="btn-primary" (click)="save()" type="button">Speichern</button>
<button class="px-3 py-2 rounded-xl border" type="button">Vorschau</button>
<button class="px-3 py-2 rounded-xl border" type="button">Veröffentlichen</button>
</div>
</form>
</section>
`
})
export class PostEditorPage {
  fb = inject(FormBuilder);
  form = this.fb.group({
    type: ['news'], title: ['', Validators.required], body: ['', Validators.required], tags: ['']
  });
  save() { /* TODO: POST/PUT /posts */ }
}
