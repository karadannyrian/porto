import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

type Project = {
  title: string;
  slug: string;
  nda: boolean;
  scope: string;
  focus: string;
  tags: string[];
  context: string;
  challenge: string;
  solution: string[];
  role: string[];
  outcome: string[];
};

@Component({
  selector: 'app-freelance',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './freelance.component.html',
  styleUrl: './freelance.component.scss',
})
export class FreelanceComponent {
  readonly profile = {
    name: 'Raka Riandanny',
    headline: 'Full-Stack TypeScript Engineer — Next.js, Angular & PostgreSQL',
    valueProp: 'I build multi-tenant SaaS products and scalable enterprise web applications with strict TypeScript, server-enforced RBAC, and resilient UI state.',
    availability: 'Available for remote part-time freelance (15–25 hrs/week)',
    bio: 'I’m a TypeScript engineer specializing in full-stack Next.js applications and large-scale Angular front ends. I focus on end-to-end type safety, server-enforced multi-tenant security, and reusable component architectures that stay fast and predictable as codebases grow. I work remotely and communicate in clear, written updates.',
    timezone: 'WIB (UTC+7), open to overlap with US/EU hours',
    workMode: 'Remote · Part-time freelance · 15–25 hrs/week',
    languages: 'Indonesian (native), English (professional)',
    cvUrl: 'assets/Raka-Riandanny-CV.pdf',
    email: 'riandannyraka@gmail.com',
    links: [
      { label: 'LinkedIn', url: 'https://linkedin.com/in/raka-riandanny' },
      { label: 'GitHub', url: 'https://github.com/karadannyrian' },
    ],
  };

  readonly featuredProject = {
    title: 'Veloce',
    subtitle: 'Multi-Tenant Project & Kanban Tracker',
    url: 'https://veloce-kanban-tracker.vercel.app/',
    repo: 'https://github.com/karadannyrian/veloce',
    description: 'An open-source, production-shaped SaaS project tracker built from scratch to demonstrate strict tenant isolation, role-based security, and resilient client state on a zero-cost serverless architecture.',
    highlights: [
      'Centralized action pipeline: session → membership → role guard → Zod validation → Prisma transaction.',
      'Optimistic drag-and-drop with server-computed fractional ordering and automatic rollback on rejection or network loss.',
      'Transactional audit logging, with every mutation recorded in the same database transaction as its state change.',
      'Isolated per-visitor demo workspaces so Admin, Member, and Viewer permissions can be explored safely.',
    ],
    tags: ['Next.js 16', 'TypeScript', 'Prisma', 'PostgreSQL', 'Tailwind CSS', 'dnd-kit'],
  };

  readonly projects: Project[] = [
    {
      title: 'Enterprise HR Platform — Employee Management',
      slug: 'employee-management',
      nda: true,
      scope: 'Core employee records, organizational hierarchy, and role-based access across four interconnected web apps.',
      focus: 'Domain modeling · RBAC · Org hierarchy',
      tags: ['TypeScript', 'Angular', 'RBAC', 'RxJS', 'REST API'],
      context: 'A mid-sized enterprise needed to digitize HR operations across four connected applications. I worked on the core front-end team building the foundational employee module used by downstream apps.',
      challenge: 'Employee data feeds every other HR module, so domain contracts and permission boundaries had to stay consistent without duplicating forms, tables, or access logic.',
      solution: [
        'Defined shared TypeScript interfaces for employee and org-unit models reused across all four applications.',
        'Built a recursive tree component for multi-level organizational hierarchies on top of the shared UI library.',
        'Implemented route-level and UI-level role-based access controls for views and mutations.',
      ],
      role: [
        'Built reusable form, data-table, and recursive tree components.',
        'Implemented route guards, permission directives, and the typed API service layer.',
        'Reviewed pull requests and maintained cross-module architectural consistency.',
      ],
      outcome: [
        'Accelerated feature delivery through a shared component and domain-model layer.',
        'Delivered a unified UX and consistent permission behavior across the HR suite.',
      ],
    },
    {
      title: 'Enterprise HR Platform — Attendance Management',
      slug: 'attendance-management',
      nda: true,
      scope: 'Real-time attendance tracking, reactive data streams, and reporting dashboards.',
      focus: 'Reactive state · Real-time tracking · Reporting',
      tags: ['TypeScript', 'RxJS', 'Angular', 'Charts', 'Performance'],
      context: 'The HR platform needed real-time attendance tracking and manager reporting dashboards integrated with the shared employee directory.',
      challenge: 'Attendance records update continuously. Managers need fast, scannable summaries without UI lag on large employee lists.',
      solution: [
        'Structured attendance events as reactive streams feeding a centralized store with unidirectional data flow.',
        'Built reusable filter and date-range controls shared across the platform.',
        'Decomposed dashboard analytics into small presentational widgets driven by a shared data stream.',
      ],
      role: [
        'Built reporting dashboards and presentational chart widgets.',
        'Implemented the reactive stream-based state layer for attendance records.',
        'Optimized large-list rendering with targeted change detection and keyed list tracking.',
      ],
      outcome: [
        'Maintained responsive rendering on high-frequency updates and large datasets.',
        'Reduced duplicate UI code by sharing filter and reporting components.',
      ],
    },
    {
      title: 'Enterprise HR Platform — Training Management',
      slug: 'training-management',
      nda: true,
      scope: 'Multi-step training approval workflows with type-safe state machines.',
      focus: 'Workflow state machines · Forms · TypeScript',
      tags: ['TypeScript', 'Angular', 'State Machines', 'Forms', 'UI Library'],
      context: 'HR teams needed a structured system to plan, assign, and track employee training approvals across multiple organizational stages.',
      challenge: 'Training requests move through strict approval stages, requiring reliable validation and unambiguous status tracking.',
      solution: [
        'Built a reusable multi-step stepper workflow with isolated per-step validation.',
        'Modeled workflow progress as discriminated TypeScript unions so invalid transitions fail at compile time.',
        'Created shared status badge and activity timeline components.',
      ],
      role: [
        'Built multi-step workflow screens and step-level validation logic.',
        'Modeled workflow states and transitions with strict TypeScript union types.',
        'Developed shared status and timeline primitives adopted by sister apps.',
      ],
      outcome: [
        'Eliminated invalid workflow-state bugs at compile time through strict state modeling.',
        'Standardized progress and timeline patterns across all four HR applications.',
      ],
    },
    {
      title: 'Enterprise HR Platform — Workload Management',
      slug: 'workload-management',
      nda: true,
      scope: 'Team workload visualization, capacity calculations, and lazy-loaded analytics.',
      focus: 'Data visualization · Capacity modeling · Bundle optimization',
      tags: ['TypeScript', 'Data Visualization', 'Angular', 'Lazy Loading', 'Charts'],
      context: 'Department managers needed an at-a-glance view of team bandwidth and project allocation to spot bottlenecks early.',
      challenge: 'Dense capacity data needed to reveal over- and under-allocation while keeping initial bundle sizes small.',
      solution: [
        'Wrapped heat-map and capacity chart components in the shared UI library behind a typed API.',
        'Kept derived business metrics in testable service layers rather than UI templates.',
        'Route-split and lazy-loaded visualization dependencies so charting code downloads on demand.',
      ],
      role: [
        'Built capacity heat-map and utilization visualization components.',
        'Implemented pure calculation services for utilization and remaining bandwidth.',
        'Configured route-level code splitting and bundle-size budgets.',
      ],
      outcome: [
        'Kept initial app load fast by isolating charting libraries behind lazy-loaded routes.',
        'Made team over-allocation immediately visible without cluttering manager views.',
      ],
    },
  ];

  readonly architecture = [
    {
      title: 'Server-enforced security & validation',
      text: 'Every mutation follows authentication, tenant membership, role guard, and schema validation inside a database transaction before state changes.',
      step: '01',
    },
    {
      title: 'End-to-end TypeScript contracts',
      text: 'Shared interfaces, discriminated unions, and typed API/action layers keep data models and permission rules aligned from database to UI.',
      step: '02',
    },
    {
      title: 'Optimistic & reactive synchronization',
      text: 'The UI responds immediately with optimistic state or RxJS streams, then rolls back or reconciles against authoritative server responses.',
      step: '03',
    },
    {
      title: 'Reusable primitives & code splitting',
      text: 'Forms, tables, steppers, and charts live in modular libraries with stable APIs. Heavy feature modules load only when needed.',
      step: '04',
    },
  ];

  readonly stack = [
    { title: 'Frontend & UI', items: ['Next.js (App Router) & React', 'Angular', 'Strict TypeScript', 'Tailwind CSS & shadcn/ui', 'SCSS & Angular Material', 'dnd-kit'] },
    { title: 'Backend, state & data', items: ['Server Actions & REST APIs', 'Prisma & PostgreSQL (Neon)', 'Better Auth & RBAC', 'Zod validation', 'RxJS & NgRx'] },
    { title: 'Tooling & delivery', items: ['Git & GitHub', 'Vercel & Cloudflare Workers', 'pnpm & Webpack', 'RBAC / IDOR testing', 'Jasmine & Karma'] },
  ];
}
