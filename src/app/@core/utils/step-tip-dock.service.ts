import { Injectable } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';

/** Shared dock for the candidate "Tahukah kamu" tip icon next to the page-bar calendar. */
@Injectable({ providedIn: 'root' })
export class StepTipDockService {
  private readonly dockedSubject = new BehaviorSubject<boolean>(false);
  readonly docked$ = this.dockedSubject.asObservable();

  private readonly openSubject = new Subject<void>();
  readonly openRequest$ = this.openSubject.asObservable();

  dock(): void {
    this.dockedSubject.next(true);
  }

  undock(): void {
    this.dockedSubject.next(false);
  }

  requestOpen(): void {
    this.undock();
    this.openSubject.next();
  }
}
