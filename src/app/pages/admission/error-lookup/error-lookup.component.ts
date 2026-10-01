import { Component } from '@angular/core';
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

  constructor(private generalService: GeneralService) {}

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
          return;
        }

        this.errorNotFound = true;
      },
      () => {
        this.loading = false;
        this.errorNotFound = true;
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

  private resetResult(notFound: boolean): void {
    this.errorDetail = null;
    this.errorNotFound = notFound;
    this.showStackTrace = false;
  }
}
