import { Observable, Subscription } from 'rxjs';
import { PagedData, PageParam } from '../data/page';
import { ChangeDetectorRef } from '@angular/core';
import { NbToastrService } from '@nebular/theme';
import { code } from '../data/code';

export const DEFAULT_PAGE_SIZE = 50;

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
  pageSize = DEFAULT_PAGE_SIZE;
  currentPage = 1;

  private config: PaginationConfig<T>;
  private currentSubscription: Subscription | null = null;

  constructor(config: PaginationConfig<T>) {
    this.config = config;
  }

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.totalElements / this.pageSize));
  }

  reset(): void {
    this.rows = [];
    this.loadingCount = 0;
    this.totalElements = 0;
    this.currentPage = 1;
    this.config.pageParam.total_elements = 0;
    this.config.pageParam.page_number = 0;
    this.config.pageParam.size = this.pageSize;
    this.config.pageParam.offset = 0;
  }

  setPage(pageNumber: number | null = null, reset = false): void {
    if (reset) {
      this.reset();
    }

    const nextPage = pageNumber || this.currentPage;
    // Before the first response, totalElements is 0 (totalPages=1). Don't clamp
    // away an intentional restore page (e.g. jump back to page 2).
    this.currentPage =
      this.totalElements > 0
        ? Math.min(Math.max(1, nextPage), this.totalPages)
        : Math.max(1, nextPage);

    if (this.currentSubscription) {
      this.currentSubscription.unsubscribe();
      this.loadingCount = Math.max(0, this.loadingCount - 1);
    }

    this.config.pageParam.page_number = this.currentPage - 1;
    this.config.pageParam.size = this.pageSize;
    this.config.pageParam.offset = (this.currentPage - 1) * this.pageSize;

    this.loadingCount++;
    this.detectChanges();

    this.currentSubscription = this.config.getData(this.config.pageParam).subscribe({
      next: (pagedData) => {
        this.loadingCount--;

        if (!pagedData) {
          if (this.config.onPageError) {
            this.config.onPageError(new Error('No data returned'));
          }
          this.detectChanges();
          return;
        }

        this.config.pageParam.total_elements = pagedData.page.total_elements;
        this.totalElements = pagedData.page.total_elements || 0;
        this.rows = pagedData.data || [];

        if (this.config.onPageLoad) {
          this.config.onPageLoad();
        }

        this.detectChanges();
      },
      error: (error) => {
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

  isLoading(): boolean {
    return this.loadingCount > 0;
  }

  destroy(): void {
    if (this.currentSubscription) {
      this.currentSubscription.unsubscribe();
      this.currentSubscription = null;
    }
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
