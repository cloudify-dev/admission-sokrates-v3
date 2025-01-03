import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef, Input,
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NbMenuService, NbToastrService } from '@nebular/theme';
import { saveAs } from 'file-saver';
import { AdmissionService } from '../../../../@core/api/admission.service';
import { code } from '../../../../@core/data/code';
import Swal from 'sweetalert2';
import { ApiService } from '../../../../@core/api/api.service';

@Component({
  selector: 'skr-information-profile',
  templateUrl: './information-profile.component.html',
  styleUrls: ['./information-profile.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InformationProfileComponent implements OnInit {

  @Input() candidate = null;
  @Input() isMobile = false;

  subscription = {
    download: null,
    profile: null,
  };

  loading = {
    download: false,
    profile: false,
  };

  error = null;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private nbMenuService: NbMenuService,
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private apiService: ApiService,
  ) { }

  ngOnInit(): void {
  }

  onDownLoad(): void {
    if (this.subscription.download) {
      this.subscription.download.unsubscribe();
    }

    this.loading.download = true;
    this.subscription.download =
      this
        .admissionService
        .downloadCandidateProfile(this.candidate.candidate.candidate_id)
        .subscribe(res => {
          if (res.status) {
            // Generate PDF in EC2
            this.apiService.generatePdfEc2(res.data)
            .subscribe((response: any) => {
              // Download blob response as file
              const url = window.URL.createObjectURL(response);
              const a = document.createElement('a');
              document.body.appendChild(a);
              a.style.display = 'none';
              a.href = url;
              a.download = res.data.title;
              a.click();
              window.URL.revokeObjectURL(url);
              document.body.removeChild(a);

              this.loading.download = false;
              this.toastr.success('Download Profile Success', 'Success');
              this.ref.detectChanges();
            }, error => {
              this.loading.download = false;
              this.toastr.danger('Internal Server Error', 'Error');
              this.ref.detectChanges();
            });
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.download = false;
          this.ref.markForCheck();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.download = false;
          this.ref.markForCheck();
        });
  }

  onClickRegistrationPage() {
    if (this.candidate.status.current_status === 'registration_unfilled') {
      setTimeout(() => {
        this.router.navigate(['../registration/ppdb'], { relativeTo: this.route });
      });
    }
  }
}
