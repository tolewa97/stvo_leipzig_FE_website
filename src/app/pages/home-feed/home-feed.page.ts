import { Component, inject } from '@angular/core';
import { AsyncPipe, NgFor } from '@angular/common';
import { ApiService } from '../../shared/data/api.service';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';

@Component({
  standalone: true, imports: [NgFor, AsyncPipe, CommonModule], template: `
<section class="grid md:grid-cols-3 gap-4">
  <article class="card" *ngFor="let p of (data$ | async) as list">
    <h3 class="text-lg font-semibold">{{p.title}}</h3>
    <p class="opacity-80">{{p.body}}</p>
  </article>
</section>`
})

export class HomeFeedPage {
  private api = inject(ApiService);
  data$: Observable<any[]> = this.api.posts() as Observable<any[]>;
}
