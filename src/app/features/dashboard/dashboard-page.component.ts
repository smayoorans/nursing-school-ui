import { CommonModule } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { StudentService } from '../../core/services/student.service';
import { StaffService } from '../../core/services/staff.service';
import { FeeService } from '../../core/services/fee.service';
import { MaterialService } from '../../core/services/material.service';
import { ExamService } from '../../core/services/exam.service';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { StatCardComponent } from '../../shared/components/stat-card/stat-card.component';

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [CommonModule, PageHeaderComponent, StatCardComponent],
  template: `
    <app-page-header title="Site Dashboard" subtitle="Quick access to courses, timeline, and participant activity." kicker="Home" />

    <section class="mb-6 flex flex-wrap gap-2">
      <button class="rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white">Course Overview</button>
      <button class="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700">Timeline</button>
      <button class="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700">Recent Activity</button>
    </section>

    <section class="grid gap-4 lg:grid-cols-3">
      <article class="card p-5 lg:col-span-2">
        <h3 class="text-sm font-bold text-slate-900">My Courses</h3>
        <div class="mt-4 grid gap-3 md:grid-cols-2">
          <div *ngFor="let course of courseOverview()" class="rounded-xl border border-slate-200 p-4 hover:bg-slate-50">
            <div class="flex items-center justify-between">
              <p class="text-sm font-bold text-slate-900">{{ course.name }}</p>
              <span class="rounded-full bg-brand-50 px-2 py-1 text-[11px] font-semibold text-brand-700">{{ course.role }}</span>
            </div>
            <p class="mt-1 text-xs text-slate-500">{{ course.semester }}</p>
            <div class="mt-3">
              <div class="mb-1 flex justify-between text-[11px] text-slate-500">
                <span>Completion</span>
                <span>{{ course.progress }}%</span>
              </div>
              <div class="h-2 rounded-full bg-slate-200">
                <div class="h-2 rounded-full bg-brand-500" [style.width.%]="course.progress"></div>
              </div>
            </div>
          </div>
        </div>
      </article>

      <article class="card p-5">
        <h3 class="text-sm font-bold text-slate-900">Timeline</h3>
        <div class="mt-4 space-y-3">
          <div class="rounded-xl border border-slate-200 p-3" *ngFor="let item of timeline()">
            <p class="text-sm font-semibold text-slate-800">{{ item.title }}</p>
            <p class="mt-1 text-xs text-slate-500">{{ item.when }}</p>
          </div>
        </div>
      </article>
    </section>

    <section class="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      <app-stat-card label="Enrolled students" [value]="student.students().length" trend="+4%" tone="good" />
      <app-stat-card label="Teaching staff" [value]="staff.teacherCount()" trend="Faculty load stable" />
      <app-stat-card label="Pending fees" [value]="currency(fee.pendingAmount())" trend="Needs follow-up" tone="warn" />
      <app-stat-card label="Active exams" [value]="exam.exams().length" trend="2 this week" />
      <app-stat-card label="Learning resources" [value]="material.materials().length" trend="+3 uploads" tone="good" />
      <app-stat-card label="Support staff" [value]="staff.staff().length - staff.teacherCount()" trend="Campus operations" />
    </section>

    <section class="mt-6 grid gap-4 lg:grid-cols-3">
      <article class="card p-5 lg:col-span-2">
        <h3 class="text-sm font-bold text-slate-900">Gradebook Snapshot</h3>
        <div class="mt-4 h-64 rounded-2xl bg-gradient-to-br from-brand-100 via-accent-100 to-slate-50 p-4">
          <div class="flex h-full items-end gap-4">
            <div *ngFor="let bar of bars" class="flex flex-1 flex-col items-center gap-2">
              <span class="text-xs font-semibold text-slate-500">{{ bar.label }}</span>
              <div class="w-full rounded-t-xl bg-brand-500/85" [style.height.%]="bar.value"></div>
            </div>
          </div>
        </div>
      </article>

      <article class="card p-5">
        <h3 class="text-sm font-bold text-slate-900">Site Announcements</h3>
        <div class="mt-4 space-y-3">
          <div class="rounded-xl border border-slate-200 p-3" *ngFor="let event of announcements()">
            <p class="text-sm font-semibold text-slate-800">{{ event.title }}</p>
            <p class="mt-1 text-xs text-slate-500">{{ event.time }}</p>
          </div>
        </div>
      </article>
    </section>
  `
})
export class DashboardPageComponent {
  readonly student = inject(StudentService);
  readonly staff = inject(StaffService);
  readonly fee = inject(FeeService);
  readonly material = inject(MaterialService);
  readonly exam = inject(ExamService);

  readonly bars = [
    { label: 'NUR101', value: 86 },
    { label: 'NUR203', value: 72 },
    { label: 'MID210', value: 68 },
    { label: 'PHM110', value: 79 },
    { label: 'CLN301', value: 83 }
  ];

  readonly announcements = computed(() => [
    { title: 'Clinical rotation groups published for Semester 4.', time: '20 mins ago' },
    { title: 'Midwifery practical rubric has been updated.', time: '2 hours ago' },
    { title: 'Payment reminder notices sent to pending accounts.', time: 'Today, 09:30 AM' },
    { title: 'New infection control resource pack uploaded.', time: 'Yesterday' }
  ]);

  readonly courseOverview = computed(() => [
    { name: 'Adult Nursing', semester: 'Semester 4', progress: 72, role: 'Teacher' },
    { name: 'Clinical Practice', semester: 'Semester 4', progress: 64, role: 'Teacher' },
    { name: 'Midwifery Essentials', semester: 'Semester 3', progress: 81, role: 'Course Lead' },
    { name: 'Pharmacology', semester: 'Semester 2', progress: 58, role: 'Teacher' }
  ]);

  readonly timeline = computed(() => [
    { title: 'Adult Care Midterm opens', when: 'May 10, 2026 · 09:00 AM' },
    { title: 'Semester 4 fee due date', when: 'April 30, 2026 · 11:59 PM' },
    { title: 'Upload revised case-study materials', when: 'April 24, 2026 · 04:00 PM' },
    { title: 'Publish Midwifery quiz grades', when: 'April 22, 2026 · 12:00 PM' }
  ]);

  readonly activity = computed(() => [
    { title: 'New material uploaded in Clinical Practice', time: '10 mins ago' },
    { title: 'Fee payment recorded for NS-2024-002', time: '40 mins ago' },
    { title: 'Adult Care Midterm scheduled', time: '2 hours ago' },
    { title: 'Student profile updated: NS-2024-004', time: 'Yesterday' }
  ]);

  currency(value: number): string {
    return new Intl.NumberFormat('en-LK', { style: 'currency', currency: 'LKR', maximumFractionDigits: 0 }).format(value);
  }
}
