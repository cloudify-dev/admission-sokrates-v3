import { Directive, EventEmitter, HostListener, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { PageParam } from '../../@core/data/page';
import { SortDirection } from '@swimlane/ngx-datatable';

export interface SortableColumn {
  prop: string;
  header: string;
  sortable?: boolean;
  type?: string;
  format?: string;
}

export interface SortEvent {
  prop: string;
  dir: string;
}

@Directive({
  selector: '[skrSortableColumn]',
  exportAs: 'skrSortableColumn',
})
export class SortableColumnDirective implements OnChanges {
  @Input('skrSortableColumn') column: SortableColumn;
  @Input() pageParam: PageParam;
  @Output() sort = new EventEmitter<SortEvent>();

  dir: 'asc' | 'desc' | null = null;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.pageParam || changes.column) {
      this.syncState();
    }
  }

  syncState(): void {
    if (!this.column || !this.column.sortable || !this.pageParam || !this.pageParam.sorts) {
      this.dir = null;
      return;
    }
    const current = this.pageParam.sorts.find((s) => s.prop === this.column.prop);
    if (!current) {
      this.dir = null;
      return;
    }
    this.dir = current.dir === SortDirection.desc ? 'desc' : 'asc';
  }

  @HostListener('click')
  onClick(): void {
    if (!this.column || !this.column.sortable) {
      return;
    }
    const nextDir = this.dir === 'asc' ? 'desc' : 'asc';
    this.dir = nextDir;
    this.sort.emit({ prop: this.column.prop, dir: nextDir });
  }
}
