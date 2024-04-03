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

@Component({
  selector: 'skr-information-profile',
  templateUrl: './information-profile.component.html',
  styleUrls: ['./information-profile.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InformationProfileComponent implements OnInit {

  @Input() candidate = null;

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
          saveAs(res, 'candidate-profile.pdf');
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
