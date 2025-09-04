import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/course-index/course-index').then(c => c.CourseIndex),
  },
  {
    path: ':id',
    loadComponent: () => import('./pages/course-detail/course-detail').then(c => c.CourseDetail),
  },
];
