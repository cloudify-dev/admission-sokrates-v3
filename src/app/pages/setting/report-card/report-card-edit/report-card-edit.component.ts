import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, Params } from '@angular/router';
import { ReportCardService } from '../../../../@core/api/report-card.service';
import { NbToastrService } from '@nebular/theme';

@Component({
  selector: 'skr-report-card-setting-edit',
  templateUrl: './report-card-edit.component.html',
  styleUrls: ['./report-card-edit.component.scss'],
})
export class ReportCardSettingEditComponent implements OnInit {

    form: FormGroup;
    isLoading = false;
    checked = false;
    type = 'offline';
    dataSet = [];
    reportCardDataMaster = [];
    error = false;
    loading = false;
    id: number;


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
        });
    }

    ngOnInit(): void {
        this.route.params.subscribe(
          (params: Params) => {
            this.type = params['type'];
            this.id = +params['id'];
          });


        this.getDataReportCardSettingMaster();
    }

    getDataReportCardSettingById() {
        this.error = null;
        this.loading = true;
        this.ref.detectChanges();
        this.reportCardService.getDataReportCardSettingById(this.id, this.type)
        .subscribe(res => {
          if (res.status) {
            if (res.data.length > 0) {
                if (this.type === 'offline') {
                    this.form.patchValue({
                        'report_card' : res.data[0].report_card_name,
                        'width_of_paper': res.data[0].offline_setting.width_of_paper,
                        'height_of_paper': res.data[0].offline_setting.height_of_paper,
                        'margin_top': res.data[0].offline_setting.margin_top,
                        'margin_right': res.data[0].offline_setting.margin_right,
                        'margin_bottom': res.data[0].offline_setting.margin_bottom,
                        'margin_left': res.data[0].offline_setting.margin_left,
                        'orientation': res.data[0].offline_setting.orientation,
                        'header': res.data[0].offline_setting.header,
                        'footer': res.data[0].offline_setting.footer,
                        'signature': res.data[0].offline_setting.signature,
                        'override_s3': res.data[0].offline_setting.override_s3,
                        'parent_view' : res.data[0].parent_view,
                    });
                } else {
                    this.form.patchValue({
                        'report_card' : res.data[0].report_card_name,
                        'width_of_paper': res.data[0].online_setting.width_of_paper,
                        'height_of_paper': res.data[0].online_setting.height_of_paper,
                        'margin_top': res.data[0].online_setting.margin_top,
                        'margin_right': res.data[0].online_setting.margin_right,
                        'margin_bottom': res.data[0].online_setting.margin_bottom,
                        'margin_left': res.data[0].online_setting.margin_left,
                        'orientation': res.data[0].online_setting.orientation,
                        'header': res.data[0].online_setting.header,
                        'footer': res.data[0].online_setting.footer,
                        'signature': res.data[0].online_setting.signature,
                        'override_s3': res.data[0].online_setting.override_s3,
                        'parent_view' : res.data[0].parent_view,
                    });
                }

                if (res.data[0].data.length > 0) {
                    for (let i = res.data[0].data.length - 1; i >= 0; i--) {
                        for (let j = this.reportCardDataMaster.length - 1; j >= 0; j--) {
                            if (res.data[0].data[i] === this.reportCardDataMaster[j].report_card_data_name) {
                                this.reportCardDataMaster[j].checked = true;
                            }
                        }
                    }
                }
            }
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

    cancel() {
        this.router.navigate(['.'], {relativeTo: this.route.parent});
    }

    save() {
        this.error = null;
        this.loading = true;
        this.ref.detectChanges();
        this.reportCardService.updateDataReportCardSetting(
            {
                id: this.id,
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

            this.getDataReportCardSettingById();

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
