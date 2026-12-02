import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import {
  ListPaginationDockService,
  ListPaginationDockState,
} from '../../../@core/utils/list-pagination-dock.service';

@Component({
  selector: 'skr-footer',
  styleUrls: ['./footer.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span class="created-by">
      Powered by <a href="https://sokrates.id" target="_blank" rel="noopener noreferrer">Sokrates</a>
    </span>

    <div class="footer-pagination" *ngIf="pagination as page">
      <skr-pagination
        [currentPage]="page.currentPage"
        [totalElements]="page.totalElements"
        [pageSize]="page.pageSize"
        [showTotal]="page.showTotal"
        (pageChange)="onPageChange($event)"
      ></skr-pagination>
    </div>

    <span class="version">
      <a href="https://changelog.sokrates.co.id" target="_blank" rel="noopener noreferrer" class="glass-pill-btn">v-next</a>
    </span>
  `,
})
export class FooterComponent implements OnInit, OnDestroy {
  pagination: ListPaginationDockState | null = null;

  private readonly destroy$ = new Subject<void>();

  constructor(
    private listPaginationDock: ListPaginationDockService,
    private ref: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.listPaginationDock.state$
      .pipe(takeUntil(this.destroy$))
      .subscribe((state) => {
        this.pagination = state;
        this.ref.markForCheck();
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onPageChange(page: number): void {
    this.listPaginationDock.requestPage(page);
  }
}
