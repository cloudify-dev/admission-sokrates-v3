import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef, Input,
  ViewChild,
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NbMenuService, NbToastrService } from '@nebular/theme';
import { saveAs } from 'file-saver';
import { AdmissionService } from '../../../../@core/api/admission.service';
import { code } from '../../../../@core/data/code';
import Swal from 'sweetalert2';
import { ApiService } from '../../../../@core/api/api.service';
import { io } from 'socket.io-client';
import { ConfigService } from '../../../../@core/utils/config.service';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'skr-information-profile',
  templateUrl: './information-profile.component.html',
  styleUrls: ['./information-profile.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InformationProfileComponent implements OnInit {
  @ViewChild('templateModalExportPdf', { static: true }) templateModalExportPdf: NgbModalRef | undefined;

  @Input() candidate = null;
  @Input() isMobile = false;

  exitTimer = 5;

  subscription = {
    download: null,
    profile: null,
    generate_pdf: null,
  };

  loading = {
    download: false,
    profile: false,
  };

  progress = {
    filtered: 0,
    percentage: 0,
    total: 0,
    completed: 0,
    word: '',
    is_done: false,
  };

  socket = null;
  socketId = null;
  exportTypeFile = 'PDF';

  error = null;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private nbMenuService: NbMenuService,
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private apiService: ApiService,
    private configService: ConfigService,
    private modalService: NgbModal,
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

  onExportPDF() {
    // Reset Progress
    this.progress = {
      filtered: 0,
      percentage: 0,
      total: 0,
      completed: 0,
      word: 'Fetching Data...',
      is_done: false,
    };

    this.exportTypeFile = 'PDF';

    if (this.subscription.generate_pdf) {
      this.subscription.generate_pdf.unsubscribe();
    }

    this.modalService.open(this.templateModalExportPdf, { size: 'lg', windowClass: 'cancel-dialog', backdrop: 'static', centered: true, keyboard: false });

    // Connect to socket io server
    if (this.socket) {
      this.socket.disconnect();
    }

    this.socket = io(this.configService.getConfig('export.url'), {
      reconnection: false,
    });

    this.socket.on('connect', () => {
      this.socketId = this.socket.id;
      // Generate PDF in EC2
      this.subscription.generate_pdf = this.admissionService
        .exportPDFCandidateProfile(this.candidate.candidate.candidate_id, {
          socketId: this.socketId,
          filename: `${this.candidate.candidate.form_number}_${this.candidate.candidate.candidate_name}_profile.pdf`.replace(/\//g, '-'),
        }).subscribe((res) => {
          // Download blob response as file
          const url = window.URL.createObjectURL(res);
          const a = document.createElement('a');
          document.body.appendChild(a);
          a.style.display = 'none';
          a.href = url;
          // a.download = res.data.filename;
          a.download = `${this.candidate.candidate.candidate_name}_profile.pdf`;
          a.click();
          window.URL.revokeObjectURL(url);
          document.body.removeChild(a);

          // this.modalService.dismissAll();
          this.socket.disconnect();
          this.toastr.success('Download success', 'Success');

          // reset timer jadi 5 detik lagi
          this.exitTimer = 5;
          this.runTimer();
        });
    });

    // Receive message from server
    this.socket.on('progress', (data) => {
      this.progress = data;
    });
  }

  runTimer() {
    if (this.exitTimer > 0) {
      setTimeout(() => {
        this.exitTimer--;
        this.runTimer(); // Call recursively
      }, 1000);
    } else {
      this.cancelExportPdf();
    }
  }

  cancelExportPdf() {
    if (this.subscription.generate_pdf) {
      this.subscription.generate_pdf.unsubscribe();
    }

    this.socket.disconnect();
    this.modalService.dismissAll();
  }

  onClickRegistrationPage() {
    if (this.candidate.status.current_status === 'registration_unfilled') {
      setTimeout(() => {
        this.router.navigate(['../registration/ppdb'], { relativeTo: this.route });
      });
    }
  }
}
