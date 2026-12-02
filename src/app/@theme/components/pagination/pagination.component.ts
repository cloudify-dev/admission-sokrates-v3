import { Component, EventEmitter, Input, OnChanges, OnDestroy, Output, SimpleChanges } from '@angular/core';
import { ListPaginationDockService } from '../../../@core/utils/list-pagination-dock.service';

export const DEFAULT_PAGE_SIZE = 50;

@Component({
  selector: 'skr-pagination',
  templateUrl: './pagination.component.html',
  styleUrls: ['./pagination.component.scss'],
})
export class PaginationComponent implements OnChanges, OnDestroy {
  @Input() currentPage = 1;
  @Input() totalElements = 0;
  @Input() pageSize = DEFAULT_PAGE_SIZE;
  @Input() showTotal = true;
  /** When true, render controls in the fixed app footer instead of inline. */
  @Input() dockToFooter = false;
  @Output() pageChange = new EventEmitter<number>();

  pages: number[] = [];
  totalPages = 1;
  startIndex = 0;
  endIndex = 0;

  constructor(private listPaginationDock: ListPaginationDockService) {}

  ngOnChanges(changes: SimpleChanges): void {
    this.update();
    if (changes.dockToFooter && !this.dockToFooter && !changes.dockToFooter.firstChange) {
      this.listPaginationDock.clear();
    }
    this.syncDock();
  }

  ngOnDestroy(): void {
    if (this.dockToFooter) {
      this.listPaginationDock.clear();
    }
  }

  update(): void {
    this.totalPages = Math.max(1, Math.ceil((this.totalElements || 0) / this.pageSize));
    if (this.currentPage > this.totalPages) {
      this.currentPage = this.totalPages;
    }

    this.startIndex = this.totalElements === 0 ? 0 : (this.currentPage - 1) * this.pageSize + 1;
    this.endIndex = Math.min(this.currentPage * this.pageSize, this.totalElements);

    const windowSize = 5;
    let start = Math.max(1, this.currentPage - Math.floor(windowSize / 2));
    const end = Math.min(this.totalPages, start + windowSize - 1);
    start = Math.max(1, end - windowSize + 1);

    this.pages = [];
    for (let page = start; page <= end; page++) {
      this.pages.push(page);
    }
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.totalPages || page === this.currentPage) {
      return;
    }
    this.currentPage = page;
    this.pageChange.emit(page);
  }

  private syncDock(): void {
    if (!this.dockToFooter) {
      // Another instance may own the footer dock; do not clear here.
      return;
    }
    if (!(this.showTotal || this.totalPages > 1) || this.totalElements <= 0) {
      this.listPaginationDock.clear();
      return;
    }
    this.listPaginationDock.publish({
      currentPage: this.currentPage,
      totalElements: this.totalElements,
      pageSize: this.pageSize,
      showTotal: this.showTotal,
      onPageChange: (page) => this.pageChange.emit(page),
    });
  }
}
