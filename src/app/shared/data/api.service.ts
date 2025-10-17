import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpEvent, HttpRequest } from '@angular/common/http';
import { environment } from '../../../environments/environments';
import { switchMap } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  base = environment.apiBaseUrl;

  posts() { return this.http.get(`${this.base}/posts`); }
  events() { return this.http.get(`${this.base}/events`); }
  media() { return this.http.get(`${this.base}/media`); }
  members() { return this.http.get(`${this.base}/members`); }

  createPost(p: any) { return this.http.post(`${this.base}/posts`, p); }
  updatePost(id: string, p: any) { return this.http.put(`${this.base}/posts/${id}`, p); }
  deletePost(id: string) { return this.http.delete(`${this.base}/posts/${id}`); }

  createEvent(p: any) { return this.http.post(`${this.base}/events`, p); }
  updateEvent(id: string, p: any) { return this.http.put(`${this.base}/events/${id}`, p); }
  deleteEvent(id: string) { return this.http.delete(`${this.base}/events/${id}`); }

  attend(eventId: string, userId: string, status: 'going' | 'maybe' | 'no') {
    return this.http.get<any>(`${this.base}/events/${eventId}`).pipe(
      switchMap((evt: any) => {
        const rest = (evt.attendees || []).filter((a: any) => a.userId !== userId);
        const attendees = [...rest, { userId, status }];
        return this.http.put(`${this.base}/events/${eventId}`, { ...evt, attendees });
      })
    );
  }

  uploadMedia(file: File, tags: string[]) {
    const form = new FormData();
    form.append('file', file);
    form.append('tags', JSON.stringify(tags));
    const req = new HttpRequest('POST', `${this.base}/media`, form, { reportProgress: true });
    return this.http.request(req);
  }
}
