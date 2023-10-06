import {ChangeDetectionStrategy, Component, Input} from '@angular/core';
import {StudentDataService} from '../../../../../../@core/api/student-data.service';

@Component({
  selector: 'skr-student-academic-history-form-data',
  templateUrl: './student-academic-history.component.html',
  styleUrls: ['./student-academic-history.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentAcademicHistoryFormDataComponent {

  @Input() student: any;

  data: any = {
    class: {
      school_location_name: null,
      class_name: null,
      year_level_name: null,
      school_level_name: null,
    },
    student: {
      nis: null,
      student_name: null,
    },
    report: [],
  };
  classAllocation: boolean;

  constructor(
    private studentDataService: StudentDataService,
  ) {
    this.classAllocation = true;
    this.getStudentReportCardData(null);
  }

  onChangeAcademicYear(item) {
    this.getStudentReportCardData(item);
  }

  onClickDownload(student, reportName, reportIdx) {
  }

  getStudentReportCardData(value) {
    this.studentDataService.getStudentReportCard({
      // academic_year: null,
      // period_id: null,
      // id: null,
      // student_id: null,
    }).subscribe((response) => {
        this.data = response['data'];
        if (this.data.student.student_name == null) {
          this.classAllocation = false;
        } else {
          this.classAllocation = true;
        }
      },
      error => {
      });
  }

}
