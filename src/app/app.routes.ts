import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./freelance/freelance.component').then(m => m.FreelanceComponent), title: 'Raka Riandanny – Full-Stack TypeScript Engineer' },
  { path: 'projects/:slug', loadComponent: () => import('./case-study/case-study.component').then(m => m.CaseStudyComponent), title: 'Case study – Raka Riandanny' },
  { path: '**', redirectTo: '' },
];
