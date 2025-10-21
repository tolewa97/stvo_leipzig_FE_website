import { Routes } from '@angular/router';
import { AuthGuard } from './auth/auth.guard';
import { RoleGuard } from './auth/role.guard';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home-feed/home-feed.page').then(m => m.HomeFeedPage), title: 'Newsfeed' },
  // { path: 'announcements', loadComponent: () => import('./pages/announcements/announcements.page').then(m => m.AnnouncementsPage) },
  // { path: 'announcements/:id', loadComponent: () => import('./pages/announcements/announcement-detail.page').then(m => m.AnnouncementDetailPage) },
  { path: 'events', loadComponent: () => import('./pages/events/events.page').then(m => m.EventsPage) },
  // { path: 'events/:id', loadComponent: () => import('./pages/events/event-detail.page').then(m => m.EventDetailPage) },
  // { path: 'members', loadComponent: () => import('./pages/members/members.page').then(m => m.MembersPage) },
  { path: 'gallery', loadComponent: () => import('./pages/gallery/gallery.page').then(m => m.GalleryPage) },
  // { path: 'about', loadComponent: () => import('./pages/about/about.page').then(m => m.AboutPage) },
  { path: 'contact', loadComponent: () => import('./pages/contact/contact.page').then(m => m.ContactPage) },
  { path: 'admin', loadComponent: () => import('./pages/admin/dashboard/admin-dashboard.page').then(m => m.AdminDashboardPage) },
  { path: 'admin/posts', loadComponent: () => import('./pages/admin/post-editor/post-editor.page').then(m => m.PostEditorPage) },
  { path: 'admin/events', loadComponent: () => import('./pages/admin/event-editor/event-editor.page').then(m => m.EventEditorPage) },
  { path: 'admin/media', loadComponent: () => import('./pages/admin/media-manager/media-manager.page').then(m => m.MediaManagerPage) },
  { path: 'admin/users', loadComponent: () => import('./pages/admin/users-admin/users-admin.page').then(m => m.UsersAdminPage) },
  { path: '**', redirectTo: '' }
];

// import { Routes } from '@angular/router';
// import { AuthGuard } from './auth/auth.guard';
// import { RoleGuard } from './auth/role.guard';

// export const routes: Routes = [
//   { path: '', loadComponent: () => import('./pages/home-feed/home-feed.page').then(m => m.HomeFeedPage), title: 'Newsfeed' },
//   // { path: 'announcements', loadComponent: () => import('./pages/announcements/announcements.page').then(m => m.AnnouncementsPage) },
//   // { path: 'announcements/:id', loadComponent: () => import('./pages/announcements/announcement-detail.page').then(m => m.AnnouncementDetailPage) },
//   { path: 'events', loadComponent: () => import('./pages/events/events.page').then(m => m.EventsPage) },
//   // { path: 'events/:id', loadComponent: () => import('./pages/events/event-detail.page').then(m => m.EventDetailPage) },
//   // { path: 'members', loadComponent: () => import('./pages/members/members.page').then(m => m.MembersPage) },
//   { path: 'gallery', loadComponent: () => import('./pages/gallery/gallery.page').then(m => m.GalleryPage) },
//   // { path: 'about', loadComponent: () => import('./pages/about/about.page').then(m => m.AboutPage) },
//   { path: 'contact', loadComponent: () => import('./pages/contact/contact.page').then(m => m.ContactPage) },
//   { path: 'admin', canActivate: [AuthGuard, RoleGuard], data: { roles: ['admin', 'organizer'] }, loadComponent: () => import('./pages/admin/dashboard/admin-dashboard.page').then(m => m.AdminDashboardPage) },
//   { path: 'admin/posts', canActivate: [AuthGuard, RoleGuard], data: { roles: ['admin', 'organizer'] }, loadComponent: () => import('./pages/admin/post-editor/post-editor.page').then(m => m.PostEditorPage) },
//   { path: 'admin/events', canActivate: [AuthGuard, RoleGuard], data: { roles: ['admin', 'organizer'] }, loadComponent: () => import('./pages/admin/event-editor/event-editor.page').then(m => m.EventEditorPage) },
//   { path: 'admin/media', canActivate: [AuthGuard, RoleGuard], data: { roles: ['admin'] }, loadComponent: () => import('./pages/admin/media-manager/media-manager.page').then(m => m.MediaManagerPage) },
//   { path: 'admin/users', canActivate: [AuthGuard, RoleGuard], data: { roles: ['admin'] }, loadComponent: () => import('./pages/admin/users-admin/users-admin.page').then(m => m.UsersAdminPage) },
//   { path: '**', redirectTo: '' }
// ];
