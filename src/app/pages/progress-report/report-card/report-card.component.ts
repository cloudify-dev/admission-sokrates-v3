import {Component, OnInit, ChangeDetectorRef, ChangeDetectionStrategy} from '@angular/core';
import { ReportCardService } from '../../../@core/api/report-card.service';
import { AcademicService } from '../../../@core/api/academic.service';


@Component({
  selector: 'skr-report-card',
  templateUrl: './report-card.component.html',
  styleUrls: ['./report-card.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReportCardComponent implements OnInit {

    error = false;
    loading = false;
    input = {
      academic_year: null,
      period_id: null,
      angkatan: null,
      school_level_id: null,
      school_location_id: null,
      school_level_relation_id: null,
      year_level_id: null,
      academic_calendar_id: null,
      class_id: null,
      student_id: null,
    };

    data = [
        {
            student_id: 1,
            student_name: 'Anak 1',
        },
    ];

    constructor(
        private ref: ChangeDetectorRef,
        private reportCardService: ReportCardService,
        private acService: AcademicService,
    ) { }

    ngOnInit(): void {
    }

    onChangeAcademicYear(params) {
        this.input.academic_year = params ? params.academic_year : null;
        this.input.period_id = params ? params.period_id : null;
    }

    onChangeSchoolLevelAndLocation(params) {
        this.input.school_level_id = params ? params.school_level_id : null;
        this.input.school_location_id = params ? params.school_location_id : null;
    }

    onChangeYearLevel(params) {
        this.input.school_level_relation_id = params ? params.school_level_relation_id : null;
        this.input.year_level_id = params ? params.year_level_id : null;

    }

    onChangeClass(params) {
        this.input.class_id = params ? params.class_id : null;
        this.input.academic_calendar_id = params ? params.academic_calendar_id : null;
        if (this.input.class_id) {
            // this.getStudentClassMember();
        }
    }

    getStudentClassMember() {
        this.acService.getStudentClassMember(this.input.class_id)
        .subscribe(res => {
            this.data = res.data;
            this.ref.detectChanges();
        }, err => {

        });
    }

    generate (index, item, status) {
        // this.data[index].isLoading = true;
        this.error = null;
        this.loading = true;
        this.ref.detectChanges();
        this.reportCardService.generate(1, item.student_id, status)
        .subscribe(res => {
           // window.open(res.data.url, '_blank');
          // const file = new Blob(res.data.url, { type: 'application/pdf' });
          // const fileURL = URL.createObjectURL(file);
          window.open(res.data.url, '_blank');
          if (res.status === 200) {
            // this.data[index].isLoading = false;
            const byteCharacters = atob(res.body);
            const byteNumbers = new Array(byteCharacters.length);
            for (let i = 0; i < byteCharacters.length; i++) {
              byteNumbers[i] = byteCharacters.charCodeAt(i);
            }
            const byteArray = new Uint8Array(byteNumbers);


            // const blob = new Blob([new Uint8Array(byteArrays)], { type: "application/pdf" });
            // const exportUrl = URL.createObjectURL(blob);
            // window.open(exportUrl);
            // URL.revokeObjectURL(exportUrl);
            this.ref.detectChanges();
          } else {
            // this.data[index].isLoading = false;
            this.error = res.message;
            this.loading = false;
            this.ref.detectChanges();
          }
        }, err => {
            this.loading = false;
            // this.data[index].isLoading = false;
            this.ref.detectChanges();
        });
    }
}
