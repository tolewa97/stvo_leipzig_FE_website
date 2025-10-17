import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

type Media = { id: string; url: string; kind: 'image' | 'video'; durationSec?: number; tags: string[] };

@Component({
  standalone: true, imports: [CommonModule], template: `
<div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
<ng-container *ngFor="let m of media()">
<figure class="card cursor-pointer" (click)="open(m)">
<ng-container [ngSwitch]="m.kind">
<img *ngSwitchCase="'image'" [src]="m.url" class="w-full rounded-xl" />
<video *ngSwitchCase="'video'" [src]="m.url" muted playsinline preload="metadata" class="w-full rounded-xl"></video>
</ng-container>
</figure>
</ng-container>
</div>
<div *ngIf="active()" class="fixed inset-0 bg-black/60 grid place-items-center p-4" (click)="active.set(null)">
<div class="card w-full max-w-5xl" (click)="$event.stopPropagation()">
<ng-container [ngSwitch]="active()?.kind">
<img *ngSwitchCase="'image'" [src]="active()?.url" class="w-full rounded-xl" />
<video *ngSwitchCase="'video'" [src]="active()?.url" controls preload="metadata" class="w-full rounded-xl"></video>
</ng-container>
</div>
</div>` })
export class GalleryPage {
  media = signal<Media[]>([{ id: '1', url: '/assets/pics/ride1.jpg', kind: 'image', tags: ['tour'] }]);
  active = signal<Media | null>(null);
  open(m: Media) { this.active.set(m); }
}
