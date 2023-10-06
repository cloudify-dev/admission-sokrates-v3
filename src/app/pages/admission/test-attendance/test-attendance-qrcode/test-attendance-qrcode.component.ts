import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, ViewChild, AfterViewInit} from '@angular/core';
import {ActivatedRoute, NavigationEnd, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {AttendanceService} from '../../../../@core/api/attendance.service';
import {code} from '../../../../@core/data/code';

@Component({
  selector: 'skr-test-attendance-qrcode',
  templateUrl: './test-attendance-qrcode.component.html',
  styleUrls: ['./test-attendance-qrcode.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TestAttendanceQrcodeComponent implements OnInit, AfterViewInit {

  @ViewChild('action') scannerAction;

  config = {
    medias: {
      audio: false,
      video: {
        width: {
          ideal: 1280,
        },
        height: {
          ideal: 720,
        },
        facingMode: 'environment',
      },
    },
    style: {
      width: '100%',
      height: '100%',
      background: '#000',
    },
    isAuto: true,
  };

  qrCode = [];
  interval;

  loading = false;
  subscription = null;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private attendanceService: AttendanceService,
    private ref: ChangeDetectorRef,
  ) {
    this.router.events.subscribe(res => {
      if (res instanceof NavigationEnd && res.url !== '/pages/admission/test-attendance/qr-code') {
        this.scannerAction.stop();
      }
    });
  }

  ngOnInit(): void {
  }

  onBackToAttendace(): void {
    this.scannerAction.stop();
    this.router.navigate([`../`], {relativeTo: this.route});
  }

  ngAfterViewInit(): void {
    this.scannerAction.start = true;
    this.qrCode = [];
    this.interval = setInterval(this.scanner, 3000);
  }

  scanner = () => {
    this.scannerAction.data.subscribe(data => {
      if (data) {
        this.qrCode.push(data);
        clearInterval(this.interval);
        this.scanAttendance();
      }
    });
  }

  scanAttendance(): void {
    if (this.qrCode.length > 1) {
      return;
    } else {

      if (this.subscription) {
        this.subscription.unsubscribe();
      }

      // schedule_participant_id#schedule_criteria_id#criteria_id#schedule_id
      const codes = this.qrCode[0].split('#');

      const criteriaId = codes[2];

      const data = {
        schedule_participant_id: +codes[0],
        schedule_criteria_id: +codes[1],
        current_date: new Date(),
        date: new Date(codes[3]),
      };

      this.loading = true;
      this.subscription =
        this
          .attendanceService
          .scanAttendance(criteriaId, data)
          .subscribe(res => {
            if (res.status) {
              this.toastr.success(code.success.data_saved, code.success.success);
              this.qrCode = [];
            } else {
              this.toastr.danger(res.message, code.error.error);
            }
            this.loading = false;
            this.ref.detectChanges();
          }, err => {
            this.toastr.danger(code.error.internal_server_error, code.error.error);
            this.loading = false;
            this.ref.detectChanges();
          });
    }
  }

  handleError(event): void {
    navigator.permissions.query({name: 'camera'})
      .then(permission => {
        if (permission.state === 'denied') {
          alert('Please enable your camera permission!');
        }
      })
      .catch(err => {
        console.error(err);
      });
  }

}
