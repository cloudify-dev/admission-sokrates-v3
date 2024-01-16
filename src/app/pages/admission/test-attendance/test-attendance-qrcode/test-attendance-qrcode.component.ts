import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, ViewChild, AfterViewInit} from '@angular/core';
import {ActivatedRoute, NavigationEnd, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {NgxScannerQrcodeComponent, ScannerQRCodeResult} from 'ngx-scanner-qrcode';
import {interval} from 'rxjs';
import {AttendanceService} from '../../../../@core/api/attendance.service';
import {code} from '../../../../@core/data/code';

@Component({
    selector: 'skr-test-attendance-qrcode',
    templateUrl: './test-attendance-qrcode.component.html',
    styleUrls: ['./test-attendance-qrcode.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TestAttendanceQrcodeComponent implements OnInit, AfterViewInit {

    @ViewChild('action') action!: NgxScannerQrcodeComponent;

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
        canvasStyles: [
            {
                lineWidth: 1,
                strokeStyle: 'green',
                fillStyle: '#55f02880',
            },
            {
                font: '0px serif',
                strokeStyle: '#fff0',
                fillStyle: '#ff0000',
            },
        ],
    };

    loading = false;
    subscription = {
        scan: null,
        constraint: null,
    };

    selectDevice = [];
    tempQR = null;

    constructor(
        private router: Router,
        private route: ActivatedRoute,
        private toastr: NbToastrService,
        private attendanceService: AttendanceService,
        private ref: ChangeDetectorRef,
    ) {
    }

    ngOnInit(): void {
    }

    onBackToAttendace(): void {
        this.router.navigate([`../`], {relativeTo: this.route});
    }

    ngAfterViewInit(): void {
        this.action.isReady.subscribe((res: any) => {
            // this.handle(this.action, 'start');
        });
    }

    handle(action: any, fn: string): void {
        const playDeviceFacingBack = (devices: any[]) => {
            const device = devices.find((f) =>
                /back|rear|environment/gi.test(f.label));
            action.playDevice(device ? device.deviceId : devices[0].deviceId);
            this.selectDevice = devices;
        };

        if (fn === 'start') {
            action[fn](playDeviceFacingBack).subscribe();
            this.ref.detectChanges();
        } else {
            action[fn]().subscribe();
            this.subscription.constraint.unsubscribe();
        }
        this.ref.detectChanges();
    }

    onChangeDevice($event) {
        this.action.playDevice($event.deviceId);
    }

    async onEvent(e: ScannerQRCodeResult[]): Promise<void> {
        if (e[0].value) {
            if (e[0].value !== this.tempQR) {
                this.scanAttendance(e[0]);
                this.tempQR = e[0].value;
            } else {
                this.tempQR = e[0].value;
            }
        }
    }

    scanAttendance(qr): void {
        const value = qr.value;
        if (qr.typeName !== 'ZBAR_QRCODE') {
            return null;
        }
        if (this.subscription.scan) {
            this.subscription.scan.unsubscribe();
        }

        // schedule_participant_id#schedule_criteria_id#criteria_id#schedule_id#start_date#end_date
        const codes = value.split('#');
        if (codes.length !== 6) {
            return null;
        }

        const criteriaId = codes[2];

        const data = {
            schedule_participant_id: +codes[0],
            schedule_criteria_id: +codes[1],
            current_date: new Date(),
            schedule_id: codes[3],
            start_date: new Date(codes[4]),
            end_date: new Date(codes[5]),
        };

        this.loading = true;
        this.subscription.scan =
            this
                .attendanceService
                .scanAttendance(criteriaId, data)
                .subscribe(res => {
                    if (res.status) {
                        this.toastr.success(code.success.data_saved, code.success.success);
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
