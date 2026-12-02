import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface ListPaginationDockState {
  currentPage: number;
  totalElements: number;
  pageSize: number;
  showTotal: boolean;
  onPageChange: (page: number) => void;
}

/** Parks list pagination in the fixed app footer while a page is active. */
@Injectable({ providedIn: 'root' })
export class ListPaginationDockService {
  private readonly stateSubject = new BehaviorSubject<ListPaginationDockState | null>(null);
  readonly state$ = this.stateSubject.asObservable();

  publish(state: ListPaginationDockState): void {
    this.stateSubject.next(state);
  }

  clear(): void {
    this.stateSubject.next(null);
  }

  requestPage(page: number): void {
    const state = this.stateSubject.value;
    if (!state) {
      return;
    }
    state.onPageChange(page);
  }
}
