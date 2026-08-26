import { ProfileData, Project, TechItem, TipTrickItem } from './types';

export const PROFILE_DATA: ProfileData = {
  name: "Manikandan Thonthiraj",
  title: "Frontend Developer",
  location: "Madurai, India",
  currentCompany: "Agaram Solutions",
  pronouns: "he/him",
  email: "manikandan.thonthiraj@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/manikandan-thonthiraj-49b80321a",
  githubUrl: "https://github.com/Manikandan-Thonthiraj",
  bio: [
    "I'm a passionate Frontend Developer based in Madurai, India, specializing in Angular and modern web technologies.",
    "Currently working at Agaram Solutions, crafting clean, scalable, and high-performance web enterprise applications.",
    "Passionate about Angular, RxJS, and TypeScript architecture, state management, and building robust developer tooling."
  ]
};

export const TECH_STACK: TechItem[] = [
  // Frontend
  {
    name: "Angular",
    category: "frontend",
    badgeColor: "bg-red-500/10 text-red-400 border-red-500/30",
    logo: "angular",
    level: "Expert",
    experience: "Production",
    description: "Signals, Standalone Components, SSR, OnPush Change Detection, RxJS Interop"
  },
  {
    name: "TypeScript",
    category: "frontend",
    badgeColor: "bg-blue-500/10 text-blue-400 border-blue-500/30",
    logo: "typescript",
    level: "Advanced",
    experience: "Production",
    description: "Generics, Utility Types, Decorators, Strict Type Safety, AST Transformations"
  },
  {
    name: "RxJS",
    category: "frontend",
    badgeColor: "bg-pink-500/10 text-pink-400 border-pink-500/30",
    logo: "rxjs",
    level: "Advanced",
    experience: "Production",
    description: "Observables, Higher-Order Mappings (switchMap, concatMap), Custom Operators"
  },
  {
    name: "JavaScript (ES6+)",
    category: "frontend",
    badgeColor: "bg-amber-500/10 text-amber-400 border-amber-500/30",
    logo: "javascript",
    level: "Expert",
    experience: "Production",
    description: "Async/Await, Event Loop, Closures, DOM APIs, Modern ECMAScript Standards"
  },
  {
    name: "HTML5 & Semantic Web",
    category: "frontend",
    badgeColor: "bg-orange-500/10 text-orange-400 border-orange-500/30",
    logo: "html5",
    level: "Expert",
    experience: "Production",
    description: "WCAG Accessibility, Semantic Structure, Web Components, Canvas"
  },
  {
    name: "CSS3 & SASS",
    category: "frontend",
    badgeColor: "bg-sky-500/10 text-sky-400 border-sky-500/30",
    logo: "css3",
    level: "Advanced",
    experience: "Production",
    description: "Flexbox, CSS Grid, SCSS Mixins, Responsive Layouts, CSS Variables"
  },
  // Backend & Tools
  {
    name: "Node.js",
    category: "backend",
    badgeColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
    logo: "nodedotjs",
    level: "Proficient",
    experience: "Production",
    description: "RESTful APIs, Express, CLI utilities, ORM engines, npm packaging"
  },
  {
    name: "Git",
    category: "tools",
    badgeColor: "bg-rose-500/10 text-rose-400 border-rose-500/30",
    logo: "git",
    level: "Advanced",
    experience: "Daily workflow",
    description: "Branching strategies, Interactive rebase, merge conflict resolution"
  },
  {
    name: "GitHub",
    category: "tools",
    badgeColor: "bg-slate-500/10 text-slate-300 border-slate-500/30",
    logo: "github",
    level: "Advanced",
    experience: "Daily workflow",
    description: "GitHub Actions CI/CD, Open Source publishing, Releases, Issues"
  }
];

export const FEATURED_PROJECTS: Project[] = [
  {
    id: "mysql-orm-lite",
    name: "mysql-orm-lite",
    repoName: "Manikandan-Thonthiraj/mysql-orm-lite",
    description: "Lightweight MySQL ORM for Node.js with connection pooling & query builder",
    longDescription: "A developer-friendly, zero-bloat MySQL ORM crafted in TypeScript for Node.js backends. Features an intuitive fluent query builder, auto-connection pooling, prepared statement protection against SQL injection, and type-safe query responses.",
    tech: ["TypeScript", "Node.js", "MySQL", "Connection Pooling", "Query Builder"],
    githubUrl: "https://github.com/Manikandan-Thonthiraj/mysql-orm-lite",
    category: "library",
    features: [
      "Intuitive fluent query builder with chaining API",
      "Built-in connection pooling and automatic reconnect handling",
      "Strict parameter binding & SQL injection prevention",
      "Full TypeScript typings with automatic record inference"
    ],
    codeSnippet: `import { OrmClient } from 'mysql-orm-lite';

const db = new OrmClient({
  host: 'localhost',
  user: 'app_user',
  database: 'production_db',
  connectionLimit: 10
});

// Fluent type-safe querying
const activeUsers = await db.table('users')
  .where('status', '=', 'active')
  .where('role', 'in', ['admin', 'manager'])
  .orderBy('created_at', 'DESC')
  .limit(20)
  .get();`
  },
  {
    id: "ng-recharts",
    name: "ng-recharts",
    repoName: "Manikandan-Thonthiraj/ng-recharts",
    description: "Angular wrapper for Recharts - bring beautiful charts to Angular apps",
    longDescription: "Bridging the ecosystem between React's declarative Recharts engine and modern Angular applications. Provides custom Angular directive and component wrappers with reactive inputs, responsive container resizing, and smooth animated data transitions.",
    tech: ["Angular", "TypeScript", "Recharts", "RxJS", "Data Visualization"],
    githubUrl: "https://github.com/Manikandan-Thonthiraj/ng-recharts",
    category: "wrapper",
    features: [
      "Declarative Angular component wrappers for Line, Bar, Area & Pie charts",
      "RxJS Observable input binding with automatic change detection triggers",
      "Custom tooltip renderers and responsive container directives",
      "Zero hassle setup for Angular 15+ standalone applications"
    ],
    codeSnippet: `@Component({
  selector: 'app-analytics-view',
  standalone: true,
  imports: [NgRechartsModule],
  template: \`
    <ng-recharts-container [responsive]="true" [height]="300">
      <ng-bar-chart [data]="monthlyMetrics$ | async">
        <ng-x-axis dataKey="month" />
        <ng-y-axis />
        <ng-tooltip />
        <ng-bar dataKey="deployments" fill="#6366f1" radius="[4, 4, 0, 0]" />
      </ng-bar-chart>
    </ng-recharts-container>
  \`
})
export class AnalyticsViewComponent {
  monthlyMetrics$ = this.metricsService.getStream();
}`
  },
  {
    id: "angular-tips-and-tricks",
    name: "angular-tips-and-tricks",
    repoName: "Manikandan-Thonthiraj/angular-tips-and-tricks",
    description: "Collection of Angular tips, tricks, and best practices",
    longDescription: "A curated compendium of real-world patterns, micro-optimizations, architectural insights, and clean code principles gathered from years of enterprise Angular application development.",
    tech: ["Angular", "RxJS", "TypeScript", "Performance", "Best Practices"],
    githubUrl: "https://github.com/Manikandan-Thonthiraj/angular-tips-and-tricks",
    category: "guide",
    features: [
      "Signals vs RxJS decision matrices and interop patterns",
      "Memory leak elimination with takeUntilDestroyed and DestroyRef",
      "Advanced OnPush change detection & custom trackBy functions",
      "InjectionContext and inject() function deep dives"
    ],
    codeSnippet: `// Tip: Clean resource cleanup with takeUntilDestroyed()
@Component({...})
export class UserLiveDashboardComponent {
  private destroyRef = inject(DestroyRef);
  private userService = inject(UserService);

  userStream$ = this.userService.getLiveUpdates().pipe(
    takeUntilDestroyed(this.destroyRef)
  );
}`
  }
];

export const ANGULAR_TIPS: TipTrickItem[] = [
  {
    id: "take-until-destroyed",
    title: "Modern Subscription Cleanup with takeUntilDestroyed",
    category: "RxJS",
    summary: "Eliminate ngOnDestroy boilerplate and Subject-based unsubscribe patterns using Angular's DestroyRef.",
    codeSnippet: `import { Component, inject, DestroyRef } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-metric-tracker',
  standalone: true,
  template: \`<div>Live count: {{ counter }}</div>\`
})
export class MetricTrackerComponent {
  // In constructor context, DestroyRef is automatically inferred!
  private subscription = interval(1000).pipe(
    takeUntilDestroyed()
  ).subscribe(val => this.counter = val);
}`,
    explanation: "Before Angular 16, developers created a private destroy$ = new Subject<void>() and ngOnDestroy() hook. With takeUntilDestroyed(), subscriptions are automatically cleaned up when the component lifecycle ends.",
    tags: ["RxJS", "Memory Management", "Angular 16+"]
  },
  {
    id: "signals-computed",
    title: "Deriving Reactive State with computed() Signals",
    category: "Angular",
    summary: "Create glitch-free, memoized reactive variables that only recalculate when dependencies change.",
    codeSnippet: `import { signal, computed } from '@angular/core';

export class CartState {
  readonly items = signal<{ id: string; price: number; quantity: number }[]>([]);
  
  // Memoized derived signal:
  readonly totalAmount = computed(() =>
    this.items().reduce((sum, item) => sum + (item.price * item.quantity), 0)
  );

  readonly formattedTotal = computed(() => \`\${this.totalAmount().toFixed(2)}\`);
}`,
    explanation: "Signals guarantee fine-grained reactivity. The computed signal evaluates lazily and caches its value until any tracked signal dependency changes.",
    tags: ["Signals", "State Management", "Performance"]
  },
  {
    id: "onpush-changedetection",
    title: "Maximize Render Performance with ChangeDetectionStrategy.OnPush",
    category: "Performance",
    summary: "Skip unnecessary component subtree checks by telling Angular to only check when Input references mutate.",
    codeSnippet: `@Component({
  selector: 'app-user-row',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`
    <div class="user-row">
      <span>{{ user.name }}</span>
      <span class="badge">{{ user.status }}</span>
    </div>
  \`
})
export class UserRowComponent {
  @Input({ required: true }) user!: User;
}`,
    explanation: "Default ChangeDetection runs on any browser event (clicks, timers, HTTP). OnPush skips checks unless an @Input reference changes, an event triggers from within the component, or an AsyncPipe emits.",
    tags: ["OnPush", "Change Detection", "Optimization"]
  },
  {
    id: "custom-utility-types",
    title: "Strict Type Narrowing with TypeScript Discriminated Unions",
    category: "TypeScript",
    summary: "Model complex asynchronous UI states with compile-time exhaustiveness guarantees.",
    codeSnippet: `type AsyncState<T> = 
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T; timestamp: number }
  | { status: 'error'; error: string; retryCount: number };

function handleApiResponse(state: AsyncState<UserProfile>) {
  switch (state.status) {
    case 'idle': return 'Click load to begin';
    case 'loading': return 'Fetching profile...';
    case 'success': return \`Welcome back, \${state.data.name}\`;
    case 'error': return \`Failed: \${state.error} (retries: \${state.retryCount})\`;
  }
}`,
    explanation: "Discriminated unions ensure that you never accidentally access state.data when state.status is 'loading' or 'error', catching state bugs at compile time.",
    tags: ["TypeScript", "Type Safety", "State Machine"]
  }
];
