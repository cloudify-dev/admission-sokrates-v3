import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {NbToastrService} from '@nebular/theme';
import {ActivatedRoute, Router} from '@angular/router';
import { code } from '../../../../../@core/data/code';
import { StudentService } from '../../../../../@core/api/student.service';
import {TranslateService} from '@ngx-translate/core';

@Component({
  selector: 'skr-internship-edit',
  templateUrl: './internship-edit.component.html',
  styleUrls: ['./internship-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InternshipEditComponent implements OnInit {

  formInternship: FormGroup;
  studentInternshipId = null;
  error = null;

  loading = {
    init: false,
    save: false,
  };

  constructor(
    private studentService: StudentService,
    private ref: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private translateService: TranslateService,
  ) { }

  ngOnInit(): void {
    this.initForm();
    this.route.params
      .subscribe(params => {
        this.studentInternshipId = +params.student_internship_id;
        this.getStudentInternship(this.studentInternshipId);
      });
  }

  initForm() {
    this.formInternship = new FormGroup({
      'academic_year': new FormControl(null, Validators.required),
      'period_id': new FormControl(null, Validators.required),
      'period_name': new FormControl(null, Validators.required),
      'nis': new FormControl(null, Validators.required),
      'student_name': new FormControl(null, Validators.required),
      'category': new FormControl('Internship', Validators.required),
      'internship_place': new FormControl(null, Validators.required),
      'internship_location': new FormControl(null, Validators.required),
      'internship_description': new FormControl(null, Validators.required),
      'internship_score': new FormControl(null, Validators.required),
      'duration': new FormControl(null, Validators.required),
    });
  }

  getStudentInternship(id: number): void {
    this.loading.init = true;
    this.studentService.getInternshipDetail(id)
      .subscribe(res => {
        if (res.status) {
          const dataStudentInternship = res.data;
          this.formInternship.patchValue({
            academic_year: dataStudentInternship.academic_year,
            period_id: dataStudentInternship.period_id,
            period_name: dataStudentInternship.period_name,
            nis: dataStudentInternship.nis,
            student_name: dataStudentInternship.student_name,
            internship_place: dataStudentInternship.internship_place,
            internship_location: dataStudentInternship.internship_location,
            internship_description: dataStudentInternship.internship_description,
            internship_score: dataStudentInternship.internship_score,
            duration: dataStudentInternship.duration,
          });
        } else {
          this.error = res.message;
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.init = false;
        this.ref.detectChanges();
      }, err => {
        this.loading.init = false;
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
      });
  }

  onCancel() {
    this.router.navigate(['../../'], {relativeTo: this.route});
  }

  onSubmit($event): void {
    if ($event) {
      if (this.formInternship.invalid) return;
      this.loading.save = true;
      this.studentService.internshipUpdate(
        this.studentInternshipId,
        this.formInternship.value)
        .subscribe(response => {
          if (response.status) {
            this.loading.save = false;
            this.translateService.get('menu_student_additional_data.internship_edit')
              .subscribe(text => {
                this.toastr.success(text.edit_data_success, code.success.success, {
                  destroyByClick: true,
                  duration: 2000,
                  icon: 'checkmark-circle-outline',
                });
                this.onCancel();
              });
          } else {
            this.error = response.message;
            this.toastr.danger(response.message);
          }
          this.loading.save = false;
          this.ref.detectChanges();
        }, error => {
          this.loading.save = false;
          this.error = code.error.internal_server_error;
          this.toastr.danger(code.error.internal_server_error);
        });
    }
  }
}
