import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

interface ColumnDef {
  key: string;
  label: string;
}

@Component({
  selector: 'app-data-table',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div class="overflow-x-auto">
        <table class="min-w-full text-sm">
          <thead class="bg-slate-50 text-left text-xs uppercase tracking-wider text-slate-500">
            <tr>
              <th *ngFor="let column of columns" class="px-4 py-3 font-semibold">{{ column.label }}</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let row of rows" class="border-t border-slate-100 hover:bg-slate-50/70">
              <td *ngFor="let column of columns" class="px-4 py-3">{{ row[column.key] }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `
})
export class DataTableComponent {
  @Input() columns: ColumnDef[] = [];
  @Input() rows: Record<string, unknown>[] = [];
}
