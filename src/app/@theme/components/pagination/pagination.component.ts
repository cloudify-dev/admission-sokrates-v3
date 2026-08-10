import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';

export const DEFAULT_PAGE_SIZE = 15;

@Component({
  selector: 'skr-pagination',
  templateUrl: './pagination.component.html',
  styleUrls: ['./pagination.component.scss'],
})
export class PaginationComponent implements OnChanges {
  @Input() currentPage = 1;
  @Input() totalElements = 0;
  @Input() pageSize = DEFAULT_PAGE_SIZE;
  @Input() showTotal = true;
  @Output() pageChange = new EventEmitter<number>();

  pages: number[] = [];
  totalPages = 1;
  startIndex = 0;
  endIndex = 0;

  ngOnChanges(changes: SimpleChanges): void {
    this.update();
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
}
