import { Component, computed, signal, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';

type Workation = {
  workationId: string;
  employee: string;
  origin: string;
  destination: string;
  start: string;
  end: string;
  workingDays: number;
  risk: 'HIGH' | 'LOW' | 'NO';
};

type SortState = { key: keyof Workation, dir: 'asc' | 'desc' };

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, DatePipe],
  template: `
  <div class="container">
    <div class="header"><h2>Workations</h2></div>
    <table class="table">
      <thead>
        <tr>
          <th class="th-sort" (click)="sortBy('workationId')">ID <span class="sort-caret">{{caret('workationId')}}</span></th>
          <th class="th-sort" (click)="sortBy('employee')">Employee <span class="sort-caret">{{caret('employee')}}</span></th>
          <th class="th-sort" (click)="sortBy('origin')">Origin <span class="sort-caret">{{caret('origin')}}</span></th>
          <th class="th-sort" (click)="sortBy('destination')">Destination <span class="sort-caret">{{caret('destination')}}</span></th>
          <th class="th-sort" (click)="sortBy('start')">Start <span class="sort-caret">{{caret('start')}}</span></th>
          <th class="th-sort" (click)="sortBy('end')">End <span class="sort-caret">{{caret('end')}}</span></th>
          <th class="th-sort" (click)="sortBy('workingDays')">Working Days <span class="sort-caret">{{caret('workingDays')}}</span></th>
          <th class="th-sort" (click)="sortBy('risk')">Risk <span class="sort-caret">{{caret('risk')}}</span></th>
        </tr>
      </thead>
      <tbody>
        <tr *ngFor="let w of sorted()">
          <td>{{w.workationId}}</td>
          <td>{{w.employee}}</td>
          <td><span class="flag">{{flag(w.origin)}}</span>{{w.origin}}</td>
          <td><span class="flag">{{flag(w.destination)}}</span>{{w.destination}}</td>
          <td>{{w.start | date:'dd/MM/yyyy'}}</td>
          <td>{{w.end | date:'dd/MM/yyyy'}}</td>
          <td>{{w.workingDays}}</td>
          <td><span class="pill" [ngClass]="riskClass(w.risk)">{{riskLabel(w.risk)}}</span></td>
        </tr>
      </tbody>
    </table>
    <p style="opacity:.7;margin-top:8px;">Click a column to sort.</p>
  </div>
  `,
  styles: []
})
export class AppComponent {
  private http = inject(HttpClient);
  data = signal<Workation[]>([]);
  sort = signal<SortState>({ key: 'workationId', dir: 'asc' });

  constructor() {
    this.http.get<Workation[]>('http://localhost:8080/workflex/workation')
      .subscribe(d => this.data.set(d));
  }

  caret(k: keyof Workation) {
    const s = this.sort();
    if (s.key !== k) return '';
    return s.dir === 'asc' ? '▲' : '▼';
  }
  sortBy(k: keyof Workation) {
    const s = this.sort();
    const dir = (s.key === k && s.dir === 'asc') ? 'desc' : 'asc';
    this.sort.set({ key: k, dir });
  }
  sorted = computed(() => {
    const arr = [...this.data()];
    const { key, dir } = this.sort();
    return arr.sort((a: any, b: any) => {
      const av = a[key], bv = b[key];
      const cmp = (''+av).localeCompare(''+bv, undefined, { numeric: true });
      return dir === 'asc' ? cmp : -cmp;
    });
  });

  riskLabel(risk: Workation['risk']) { return risk === 'HIGH' ? 'High risk' : 'No risk'; }
  riskClass(risk: Workation['risk']) { return risk === 'HIGH' ? 'pill red' : (risk === 'LOW' ? 'pill yellow' : 'pill green'); }

  flag(country: string): string {
    const map: Record<string,string> = {
      'Germany':'DE','United States':'US','Ukraine':'UA','Belgium':'BE','Spain':'ES','Greece':'GR','India':'IN',
      'United Kingdom':'GB','France':'FR','Italy':'IT','Portugal':'PT','Poland':'PL','Netherlands':'NL','Austria':'AT','Switzerland':'CH'
    };
    const code = map[country];
    if (!code) return '🏳️';
    return code.toUpperCase().replace(/./g, c => String.fromCodePoint(127397 + c.charCodeAt(0)));
  }
}
