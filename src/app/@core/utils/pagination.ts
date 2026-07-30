import { Observable, Subscription } from 'rxjs';
import { PagedData, PageInfo, PageParam } from '../data/page';
import { ChangeDetectorRef } from '@angular/core';
import { NbToastrService } from '@nebular/theme';
import { code } from '../data/code';

export interface PaginationConfig<T> {
  getData: (pageParam: PageParam) => Observable<PagedData<T> | undefined>;
  pageParam: PageParam;
  getTablePageSize?: () => number | undefined;
  toastr?: NbToastrService;
  changeDetectorRef?: ChangeDetectorRef;
  onPageLoad?: () => void;
  onPageError?: (error: any) => void;
}

export class PaginationHelper<T> {
  rows: T[] = [];
  loadingCount = 0;
  totalElements = 0;

  private cache: Map<number, boolean> = new Map();
  private config: PaginationConfig<T>;
  private currentSubscription: Subscription | null = null;
  private pendingPageNumber: number | null = null;

  constructor(config: PaginationConfig<T>) {
    this.config = config;
  }

  reset(pageSize?: number): PageInfo {
    this.rows = [];
    this.cache.clear();
    this.loadingCount = 0;
    this.totalElements = 0;
    this.config.pageParam.total_elements = 0;
    this.config.pageParam.page_number = 0;
    return this.config.pageParam.resetPage(pageSize);
  }

  setPage(pageInfo: PageInfo | null = null, reset = false): void {
    if (reset) {
      const pageSize = this.config.getTablePageSize?.();
      pageInfo = this.reset(pageSize);
      this.detectChanges();
    }

    this.config.pageParam.fromPageInfo(pageInfo);

    const pageNumber = this.config.pageParam.page_number;
    const offset = this.config.pageParam.offset;
    const size = this.config.pageParam.size;

    const tempRows = this.rows.slice(offset, size * (pageNumber + 1));
    if (tempRows.some((v) => !v) && this.loadingCount === 0) {
      this.cache.set(pageNumber, false);
    }

    if (this.cache.get(pageNumber)) {
      return;
    }

    if (this.currentSubscription) {
      this.currentSubscription.unsubscribe();
      this.loadingCount = Math.max(0, this.loadingCount - 1);
      if (this.pendingPageNumber !== null) {
        this.cache.set(this.pendingPageNumber, false);
      }
    }

    this.pendingPageNumber = pageNumber;
    this.cache.set(pageNumber, true);
    this.loadingCount++;
    this.detectChanges();

    this.currentSubscription = this.config.getData(this.config.pageParam).subscribe({
      next: (pagedData) => {
        this.pendingPageNumber = null;

        if (!pagedData) {
          this.loadingCount--;
          this.detectChanges();
          if (this.config.onPageError) {
            this.config.onPageError(new Error('No data returned'));
          }
          return;
        }

        this.config.pageParam.total_elements = pagedData.page.total_elements;
        this.totalElements = pagedData.page.total_elements || 0;

        if (!this.rows || this.rows.length < this.totalElements) {
          this.rows = new Array<T>(this.totalElements);
        }

        const start = offset;
        const newRows = [...this.rows];
        newRows.splice(start, pagedData.page.size, ...pagedData.data);
        this.rows = newRows;

        this.loadingCount--;

        if (this.config.onPageLoad) {
          this.config.onPageLoad();
        }

        this.detectChanges();
      },
      error: (error) => {
        if (this.pendingPageNumber !== null) {
          this.cache.set(this.pendingPageNumber, false);
        }
        this.pendingPageNumber = null;
        this.loadingCount--;

        const errorMessage = error?.error?.message || error?.message || 'Failed to load data';
        if (this.config.toastr) {
          this.config.toastr.danger(errorMessage, code.error.error);
        }

        if (this.config.onPageError) {
          this.config.onPageError(error);
        }

        this.detectChanges();
      },
    });
  }

  removeRowAt(index: number): void {
    if (index >= 0 && index < this.rows.length) {
      this.rows.splice(index, 1);
      this.totalElements = Math.max(0, this.totalElements - 1);
      this.config.pageParam.total_elements = this.totalElements;
    }
  }

  findRowIndex(predicate: (item: T) => boolean): number {
    return this.rows.findIndex(predicate);
  }

  get currentPage(): number {
    return this.config.pageParam.page_number;
  }

  get pageSize(): number {
    return this.config.pageParam.size || 30;
  }

  isLoading(): boolean {
    return this.loadingCount > 0;
  }

  destroy(): void {
    if (this.currentSubscription) {
      this.currentSubscription.unsubscribe();
      this.currentSubscription = null;
    }
    this.cache.clear();
    this.rows = [];
    this.loadingCount = 0;
    this.totalElements = 0;
  }

  private detectChanges(): void {
    if (this.config.changeDetectorRef) {
      this.config.changeDetectorRef.detectChanges();
    }
  }
}
