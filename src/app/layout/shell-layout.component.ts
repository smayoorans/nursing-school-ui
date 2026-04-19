import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../core/services/auth.service';
import { NotificationService } from '../core/services/notification.service';
import { UiStateService } from '../core/services/ui-state.service';
import { ToastComponent } from '../shared/components/toast/toast.component';

@Component({
  selector: 'app-shell-layout',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, RouterOutlet, ToastComponent],
  template: `
    <div class="min-h-screen bg-slate-100">
      <div class="flex">
        <aside class="hidden min-h-screen w-80 shrink-0 bg-slate-900 px-5 py-6 text-slate-100 lg:block">
          <h2 class="text-lg font-extrabold">Nursing LMS</h2>
          <p class="mt-1 text-xs text-slate-400">Moodle-style Prototype</p>

          <div class="mt-8 space-y-6 text-sm">
            <section *ngFor="let section of activeNavSections()">
              <p class="mb-2 px-3 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">{{ section.title }}</p>
              <nav class="space-y-1">
                <a
                  *ngFor="let item of section.items"
                  [routerLink]="item.link"
                  routerLinkActive="bg-brand-700 text-white"
                  class="flex items-center gap-2 rounded-xl px-3 py-2 text-slate-300 hover:bg-slate-800 hover:text-white"
                >
                  <span class="text-xs">{{ item.icon }}</span>
                  <span>{{ item.label }}</span>
                </a>
              </nav>
            </section>
          </div>
        </aside>

        <div class="w-full">
          <header class="sticky top-0 z-20 border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur lg:px-8">
            <div class="flex flex-wrap items-center justify-between gap-4">
              <div class="flex items-center gap-3">
                <input
                  class="w-56 rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
                  placeholder="Search courses, users, materials"
                />
                <div>
                  <p class="text-xs uppercase tracking-wider text-slate-500">Logged in as</p>
                  <p class="mt-1 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-sm font-semibold text-slate-700">
                    {{ auth.userRole() || ui.role() }}
                  </p>
                </div>
              </div>

              <div class="flex items-center gap-2">
                <button class="rounded-xl border border-slate-200 px-3 py-2 text-sm hover:bg-slate-50">Calendar</button>
                <button class="rounded-xl border border-slate-200 px-3 py-2 text-sm hover:bg-slate-50">Messages</button>
                <button class="relative rounded-xl border border-slate-200 px-3 py-2 text-sm" (click)="toggleNotifications()">
                  Alerts
                  <span *ngIf="unreadCount()" class="ml-1 rounded-full bg-rose-600 px-2 py-0.5 text-xs text-white">{{ unreadCount() }}</span>
                </button>
                <div class="rounded-xl bg-brand-50 px-3 py-2 text-sm font-semibold text-brand-700">{{ auth.user()?.name || 'User' }}</div>
                <button class="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm font-semibold text-rose-700 hover:bg-rose-100" (click)="logout()">
                  Logout
                </button>
              </div>
            </div>

            <div class="mt-3 flex items-center gap-2 text-xs text-slate-500">
              <span>Home</span>
              <span>/</span>
              <span class="font-semibold text-slate-700">Site dashboard</span>
            </div>

            <div *ngIf="notificationOpen()" class="card absolute right-4 top-24 w-[22rem] p-4 lg:right-8">
              <h3 class="mb-3 text-sm font-bold text-slate-800">Notifications</h3>
              <div class="space-y-2">
                <button
                  *ngFor="let item of notifications.notifications()"
                  class="w-full rounded-xl border p-3 text-left text-xs hover:bg-slate-50"
                  [class.border-brand-200]="!item.read"
                  [class.border-slate-200]="item.read"
                  (click)="read(item.id)"
                >
                  <p class="font-semibold text-slate-800">{{ item.title }}</p>
                  <p class="mt-1 text-slate-500">{{ item.message }}</p>
                </button>
              </div>
            </div>
          </header>

          <main class="p-4 lg:p-8">
            <router-outlet />
          </main>
        </div>
      </div>
      <app-toast />
    </div>
  `
})
export class ShellLayoutComponent {
  readonly auth = inject(AuthService);
  readonly ui = inject(UiStateService);
  readonly notifications = inject(NotificationService);
  readonly notificationOpen = signal(false);
  readonly unreadCount = computed(() => this.notifications.unreadCount());

  readonly navSections = [
    {
      title: 'Main',
      items: [
        { label: 'Site Dashboard', link: '/dashboard', icon: '▦' },
        { label: 'My Courses', link: '/materials', icon: '▤' },
        { label: 'Online Exams', link: '/online-exams', icon: '◷' }
      ]
    },
    {
      title: 'Participants',
      items: [
        { label: 'Students', link: '/students', icon: '◉' },
        { label: 'Teachers & Staff', link: '/staff', icon: '◎' }
      ]
    },
    {
      title: 'Assessment',
      items: [
        { label: 'Grades & Results', link: '/results', icon: '▣' },
        { label: 'Semester Fees', link: '/fees', icon: '◌' }
      ]
    },
    {
      title: 'System',
      items: [{ label: 'Profile & Preferences', link: '/profile', icon: '⚙' }]
    }
  ];

  readonly studentNavSections = [
    {
      title: 'My Learning',
      items: [
        { label: 'Student Portal', link: '/student-portal', icon: '▦' },
        { label: 'My Courses', link: '/materials', icon: '▤' },
        { label: 'My Exams', link: '/online-exams', icon: '◷' }
      ]
    },
    {
      title: 'My Records',
      items: [
        { label: 'My Dashboard', link: '/student-portal', icon: '▣' },
        { label: 'Profile', link: '/profile', icon: '⚙' }
      ]
    }
  ];

  readonly teacherNavSections = [
    {
      title: 'Teaching',
      items: [
        { label: 'Teacher Portal', link: '/teacher-portal', icon: '▦' },
        { label: 'Students', link: '/students', icon: '◉' },
        { label: 'Online Exams', link: '/online-exams', icon: '◷' },
        { label: 'Gradebook', link: '/results', icon: '▣' }
      ]
    },
    {
      title: 'Content',
      items: [
        { label: 'Study Materials', link: '/materials', icon: '▤' },
        { label: 'Upload Material', link: '/materials/new', icon: '◍' },
        { label: 'Profile', link: '/profile', icon: '⚙' }
      ]
    }
  ];

  readonly activeNavSections = computed(() => {
    const role = this.auth.userRole();
    if (role === 'Student') {
      return this.studentNavSections;
    }

    if (role === 'Teacher') {
      return this.teacherNavSections;
    }

    return this.navSections;
  });

  read(id: string): void {
    this.notifications.markAsRead(id);
  }

  toggleNotifications(): void {
    this.notificationOpen.set(!this.notificationOpen());
  }

  logout(): void {
    this.auth.logout();
  }
}
