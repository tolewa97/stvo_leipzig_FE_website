import { Component, signal } from '@angular/core';
import { CommonModule, NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
type Media = {
  id: string; url: string; kind: 'image' | 'video';
  durationSec?: number; tags: string[]; uploadedAt: number; author: string
};
@Component({
  standalone: true,
  selector: 'app-media-manager',
  imports: [NgFor, NgIf, CommonModule, FormsModule],
  template: `
<section class="card">
<h2 class="text-xl mb-4">Media Manager</h2>
<div class="mb-4 grid md:grid-cols-2 gap-4">
<div class="card">
<h3 class="font-semibold mb-2">Upload</h3>
<input type="file" accept="image/*,video/*" (change)="onFile($event)" />
<div *ngIf="fileName()" class="mt-2 text-[color:var(--color-muted)]">{{fileName()}}</div>
<label class="block mt-3">Tags (Komma‑getrennt)
<input class="w-full rounded-xl bg-transparent border p-2" [(ngModel)]="tags" />
</label>
<button class="btn-primary mt-3" (click)="startUpload()" [disabled]="!file">Hochladen</button>
<div *ngIf="progress()>0" class="mt-3">Fortschritt: {{progress()}}%</
div>
<div *ngIf="error()" class="mt-2 text-red-400">{{error()}}</div>
</div>
<div class="card">
<h3 class="font-semibold mb-2">Hinweise</h3>
<ul class="list-disc pl-4 text-[color:var(--color-muted)]">
<li>Bilder (JPEG/PNG/WebP) – Videos bis 60s (MP4/WebM)</li>
<li>Videos werden clientseitig auf Länge geprüft</li>
<li>Später: Server‑seitiges Transcoding/Thumbnails</li>
</ul>
</div>
</div>
<h3 class="font-semibold mb-2">Zuletzt hochgeladen</h3>
<div class="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
<figure *ngFor="let m of recent()" class="card">
<ng-container [ngSwitch]="m.kind">
<img *ngSwitchCase="'image'" [src]="m.url" class="w-full rounded-xl" alt="" />
<video *ngSwitchCase="'video'" [src]="m.url" class="w-full rounded-
xl" controls preload="metadata"></video>
</ng-container>
<figcaption class="mt-1 text-sm text-[color:var(--color-muted)]">{{m.tags.join(', ') || '—'}}</figcaption>
</figure>
</div>
</section>
`
})
export class MediaManagerPage {
  file: File | null = null;
  fileName = signal('');
  progress = signal(0);
  error = signal('');
  tags = '';
  recent = signal<Media[]>([]);
  onFile(evt: Event) {
    const input = evt.target as HTMLInputElement;
    const f = input.files?.[0] || null;
    this.file = f; this.fileName.set(f ? f.name : ''); this.error.set('');
  }
  async startUpload() {
    if (!this.file) return;
    const f = this.file;
    const isVideo = f.type.startsWith('video/');
    if (isVideo) {
      const ok = await this.checkVideoDuration(f, 60);
      if (!ok) { this.error.set('Video länger als 60 Sekunden.'); return; }
    }
    // Simulierter Upload‑Progress + sofortige Anzeige über ObjectURL
    const url = URL.createObjectURL(f);
    const media: Media = {
      id: Math.random().toString(36).slice(2),
      url, kind: isVideo ? 'video' : 'image',
      durationSec: undefined,
      tags: this.tags.split(',').map(t => t.trim()).filter(Boolean),
      uploadedAt: Date.now(), author: 'admin'
    };
    this.progress.set(10);
    await new Promise(r => setTimeout(r, 200)); this.progress.set(55);
    await new Promise(r => setTimeout(r, 200)); this.progress.set(100);
    // TODO: an API hochladen (FormData) → /media
    this.recent.set([media, ...this.recent()]);
    this.file = null; this.fileName.set(''); this.tags = '';
    setTimeout(() => this.progress.set(0), 700);
  }
  checkVideoDuration(file: File, maxSec: number): Promise<boolean> {
    return new Promise(res => {
      const el = document.createElement('video');
      el.preload = 'metadata';
      el.onloadedmetadata = () => {
        const ok = (el.duration || 0) <= maxSec + 0.25; // Toleranz
        URL.revokeObjectURL(el.src);
        res(ok);
      };
      el.src = URL.createObjectURL(file);
    });
  }
}
