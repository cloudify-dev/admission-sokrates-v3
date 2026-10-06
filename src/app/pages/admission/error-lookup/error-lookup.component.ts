import { ChangeDetectorRef, Component } from '@angular/core';
import { GeneralService } from '../../../@core/api/general.service';

@Component({
  selector: 'skr-error-lookup',
  templateUrl: './error-lookup.component.html',
  styleUrls: ['./error-lookup.component.scss'],
})
export class ErrorLookupComponent {
  errorUuid = '';
  errorDetail: any = null;
  errorNotFound = false;
  loading = false;
  showStackTrace = false;

  constructor(private generalService: GeneralService, private ref: ChangeDetectorRef) {}

  onSearch(): void {
    const errorUuid = this.errorUuid.trim();

    if (!errorUuid) {
      this.resetResult(true);
      return;
    }

    this.loading = true;
    this.resetResult(false);

    this.generalService.getAdmissionErrorDetail(errorUuid).subscribe(
      (response) => {
        this.loading = false;

        if (response.status) {
          this.errorDetail = response.data;
        } else {
          this.errorNotFound = true;
        }

        this.ref.detectChanges();
      },
      () => {
        this.loading = false;
        this.errorNotFound = true;
        this.ref.detectChanges();
      },
    );
  }

  toggleStackTrace(): void {
    this.showStackTrace = !this.showStackTrace;
  }

  formatTrace(trace: any): string {
    if (!trace) {
      return 'No stack trace is available.';
    }

    return typeof trace === 'string' ? trace : JSON.stringify(trace, null, 2);
  }

  formatTechnicalDetails(): string {
    return JSON.stringify(
      {
        code: this.errorDetail?.error_code,
        operation: this.errorDetail?.error_context,
        query: this.errorDetail?.error_query,
        detail: this.errorDetail?.error_detail?.detail,
        hint: this.errorDetail?.error_detail?.hint,
        position: this.errorDetail?.error_detail?.position,
        table: this.errorDetail?.error_detail?.table,
        column: this.errorDetail?.error_detail?.column,
        constraint: this.errorDetail?.error_detail?.constraint,
      },
      null,
      2,
    );
  }

  private resetResult(notFound: boolean): void {
    this.errorDetail = null;
    this.errorNotFound = notFound;
    this.showStackTrace = false;
  }
}
