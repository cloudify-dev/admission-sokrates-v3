import { Component, OnInit, TemplateRef, ChangeDetectorRef } from '@angular/core';
import { NbDialogService } from '@nebular/theme';
import { ReportCardService } from '../../../../@core/api/report-card.service';
import { ActivatedRoute, Router } from '@angular/router';
import {NbToastrService} from '@nebular/theme';

@Component({
  selector: 'skr-report-card-setting-list',
  templateUrl: './report-card-list.component.html',
  styleUrls: ['./report-card-list.component.scss'],
})
export class ReportCardSettingListComponent implements OnInit {

    param = {
        academic_calendar_id: null,
        school_level_relation_id: null,
        report_card: null,
        academic_year: null,
        period_id: null,
        school_level_id: null,
        school_location_id: null,
    };

    error = false;
    loading = false;
    reportCardDataSetting: any;

    constructor(
        private dialogService: NbDialogService,
        private ref: ChangeDetectorRef,
        private reportCardService: ReportCardService,
        private router: Router,
        private route: ActivatedRoute,
        private toastr: NbToastrService,
    ) { }

    ngOnInit(): void {
        this.getDataReportCardSetting();
    }

    open(dialog: TemplateRef<any>, data) {
        this.dialogService.open(dialog, {
          context: data,
        });
    }

    onChangeAcademicYear(item) {
        this.param.academic_year = item ? item.academic_year : null;
        this.param.period_id = item ? item.period_id : null;
    }

    onChangeSchoolLevelAndLocation(item) {
        this.param.school_level_id = item ? item.school_level_id : null;
        this.param.school_location_id = item ? item.school_location_id : null;
    }

    onChangeReportCard(item) {
        this.param.report_card = item ? item : null;
        this.getDataReportCardSetting();
    }

    getDataReportCardSetting() {
        this.error = null;
        this.loading = true;
        this.ref.detectChanges();
        this.reportCardService.getDataReportCardSetting(
            this.param.academic_year,
            this.param.period_id,
            this.param.school_level_id,
            this.param.school_location_id,
            this.param.report_card,
        )
        .subscribe(res => {
          if (res.status) {
            this.reportCardDataSetting = res.data;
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

    edit(item, name) {
        this.router.navigate(['../', name, item.report_card_setting_id, 'edit'], {relativeTo: this.route});
    }

    delete(item) {
        this.reportCardService.deleteDataReportCardSetting(item.report_card_setting_id).subscribe(res => {
            if (res.status) {
                this.toastr.success('Delete data succeed', 'Success');
                this.getDataReportCardSetting();
                this.ref.detectChanges();
            }
        }, err => {
            this.toastr.danger('Internal Server Error');
        });
    }
}
