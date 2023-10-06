import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ReportCardService } from '../../../../@core/api/report-card.service';
import { NbToastrService } from '@nebular/theme';

@Component({
  selector: 'skr-report-card-setting-add',
  templateUrl: './report-card-add.component.html',
  styleUrls: ['./report-card-add.component.scss'],
})
export class ReportCardSettingAddComponent implements OnInit {

    form: FormGroup;
    isLoading = false;
    checked = false;
    type = 'offline';
    dataSet = [];
    reportCardDataMaster = [];
    error = false;
    loading = false;
    pdfSrc = null;

    constructor(
        private router: Router,
        private route: ActivatedRoute,
        private ref: ChangeDetectorRef,
        private toastr: NbToastrService,
        private reportCardService: ReportCardService,
    ) {
        this.form = new FormGroup({
            'report_card': new FormControl(null),
            'academic_calendar_id': new FormControl(null),
            'academic_year': new FormControl(null),
            'period_id': new FormControl(null),
            'school_level_id': new FormControl(null),
            'school_location_id': new FormControl(null),
            'year_level': new FormControl(null),
            'width_of_paper': new FormControl(210),
            'height_of_paper': new FormControl(297),
            'margin_top': new FormControl(10),
            'margin_right': new FormControl(10),
            'margin_bottom': new FormControl(10),
            'margin_left': new FormControl(10),
            'orientation': new FormControl(null),
            'header': new FormControl(false),
            'footer': new FormControl(false),
            'signature': new FormControl(false),
            'override_s3': new FormControl(false),
            'all_school_location': new FormControl(false),
            'parent_view' : new FormControl(false),
            'watermark' : new FormControl(false),
            'watermark_type' : new FormControl(null),
            'watermark_text' : new FormControl(null),
            'watermark_image' : new FormControl(null),
            'table_score' : new FormControl(null),
        });
    }

    ngOnInit(): void {
      this.route.params
      .subscribe(params => {
        this.type = params.type;
      });
      this.getDataReportCardSettingMaster();
    }

    submit() {

    }

    previewTableScore() {
        this.error = null;
        this.loading = true;
        this.ref.detectChanges();
        this.reportCardService.generate(null, null, this.form.get('table_score').value)
        .subscribe(res => {
          if (res.status === 200) {
            const byteCharacters = atob(res.body);
            const byteNumbers = new Array(byteCharacters.length);
            for (let i = 0; i < byteCharacters.length; i++) {
              byteNumbers[i] = byteCharacters.charCodeAt(i);
            }
            const byteArray = new Uint8Array(byteNumbers);
            const file = new Blob([byteArray], { type: 'application/pdf;base64' });
            const fileURL = URL.createObjectURL(file);
            // window.open(fileURL);
            this.pdfSrc = fileURL;
            // const blob = new Blob([new Uint8Array(byteArrays)], { type: "application/pdf" });
            // const exportUrl = URL.createObjectURL(blob);
            // window.open(exportUrl);
            // URL.revokeObjectURL(exportUrl);
            this.ref.detectChanges();
          } else {
            this.error = res.message;
            this.loading = false;
            this.ref.detectChanges();
          }
        }, err => {
            this.loading = false;
            this.ref.detectChanges();
        });
    }

    onCancel() {
        this.router.navigate(['../'], {relativeTo: this.route});
    }

    onChangeAcademicYear(item) {
        this.form.get('academic_year').setValue(item ? item.academic_year : null);
        this.form.get('period_id').setValue(item ? item.period_id : null);
    }

    onChangeSchoolLevelAndLocation(item) {
        this.form.get('school_level_id').setValue(item ? item.school_level_id : null);
        this.form.get('school_location_id').setValue(item ? item.school_location_id : null);
    }

    onChangeYearLevel(item) {
        this.form.get('year_level').setValue(item ? item : null);
    }

    save() {
        this.error = null;
        this.loading = true;
        this.ref.detectChanges();
        this.reportCardService.createDataReportCardSetting(
            {
                items: this.form.value,
                data: this.reportCardDataMaster,
                type: this.type,
            },
        )
        .subscribe(res => {
          if (res.status) {
            this.toastr.success('Data Saved', 'Report Card Setting');

            this.loading = false;
            this.ref.detectChanges();

            this.router.navigate(['.'], {relativeTo: this.route.parent});
          } else {
            this.error = res.message;
            this.loading = false;
            this.ref.detectChanges();
          }
        }, err => {
            this.loading = false;
            this.ref.detectChanges();
        });
    }

    cancel() {
        this.router.navigate(['.'], {relativeTo: this.route.parent});
    }

    getDataReportCardSettingMaster() {
        this.error = null;
        this.loading = true;
        this.ref.detectChanges();
        this.reportCardService.getDataReportCardSettingMaster()
        .subscribe(res => {
          if (res.status) {
            this.reportCardDataMaster = res.data;
            this.loading = false;
            this.ref.detectChanges();
          } else {
            this.error = res.message;
            this.loading = false;
            this.ref.detectChanges();
          }
        }, err => {
            this.loading = false;
            this.ref.detectChanges();
        });
    }

    checkAll(item) {
        this.reportCardDataMaster.forEach(function(i) {
            i.checked = item;
        });
    }

    check(item, index) {
        this.reportCardDataMaster[index].checked = item;
    }
}
