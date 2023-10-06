import {ChangeDetectionStrategy, ChangeDetectorRef, Component, Input, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {FormControl, FormGroup} from '@angular/forms';
import {StudentDataService} from '../../../../../../@core/api/student-data.service';
import {TranslateService} from '@ngx-translate/core';
import {AcademicService} from '../../../../../../@core/api/academic.service';
import {code} from '../../../../../../@core/data/code';
import {NbToastrService} from '@nebular/theme';

@Component({
  selector: 'skr-student-profile-form',
  templateUrl: './student-profile.component.html',
  styleUrls: ['./student-profile.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentProfileFormComponent implements OnInit {

  @Input() student: any;

  id: number;
  studentProfileForm: FormGroup;
  academic_year: string;
  year_level_id: number;
  error: any;

  loading = {
    init: false,
    save: false,
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private toastr: NbToastrService,
    private studentDataService: StudentDataService,
    private academicService: AcademicService,
    private ref: ChangeDetectorRef,
    private translateService: TranslateService,
  ) {
  }

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.getCurrentAcademicYear();
    this.initForm();
    if (this.student) {
      this.getStudentProfile();
    }
  }

  getCurrentAcademicYear() {
    this.loading.init = true;
    this.academicService.getCurrentAcademicYear()
      .subscribe(response => {
        if (response.status) {
          this.academic_year = response.data['academic_year'];
        } else {
          this.error = response.message;
          this.toastr.danger(response.message);
        }
        this.loading.init = false;
        this.ref.detectChanges();
      }, error => {
        this.loading.init = false;
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
      });
  }

  initForm() {
    this.studentProfileForm = new FormGroup({
      'student_profile_id': new FormControl(null),
      'student_id': new FormControl(null),
      'academic_year': new FormControl(null),
      'year_level_id': new FormControl(null),
      'first_language': new FormControl(null),
      'other_language': new FormControl(null),
      'child_interest': new FormControl(null),
      'child_best_at': new FormControl(null),
      'child_achievements': new FormControl(null),
      'child_needs': new FormControl(null),
      'child_past': new FormControl(null),
      'concerns_academics': new FormControl(null),
      'concerns_speech': new FormControl(null),
      'concerns_motor_skills': new FormControl(null),
      'concerns_social_skills': new FormControl(null),
      'concerns_medical': new FormControl(null),
      'concerns_food_restrictions': new FormControl(null),
      'concerns_self_help': new FormControl(null),
      'suggestions': new FormControl(null),
      'questions_programme': new FormControl(null),
      'other_information': new FormControl(null),
      'assist_areas': new FormControl(null),
      'completed_by': new FormControl(null),
      'completed_at': new FormControl(null),
    });
  }

  getStudentProfile() {
    this.year_level_id = this.student['enroll_year_level_id'];
    const studentProfile = this.student?.student_profile || {};
    if (studentProfile['student_profile_id'] !== null && studentProfile['student_profile_id'] !== 0) {
      this.studentProfileForm.patchValue({
        'student_profile_id': studentProfile['student_profile_id'],
        'student_id': studentProfile['student_id'],
        'academic_year': studentProfile['academic_year'],
        'year_level_id': studentProfile['year_level_id'],
        'first_language': studentProfile['first_language'],
        'other_language': studentProfile['other_language'],
        'child_interest': studentProfile['child_interest'],
        'child_best_at': studentProfile['child_best_at'],
        'child_achievements': studentProfile['child_achievements'],
        'child_needs': studentProfile['child_needs'],
        'child_past': studentProfile['child_past'],
        'concerns_academics': studentProfile['concerns_academics'],
        'concerns_speech': studentProfile['concerns_speech'],
        'concerns_motor_skills': studentProfile['concerns_motor_skills'],
        'concerns_social_skills': studentProfile['concerns_social_skills'],
        'concerns_medical': studentProfile['concerns_medical'],
        'concerns_food_restrictions': studentProfile['concerns_food_restrictions'],
        'concerns_self_help': studentProfile['concerns_self_help'],
        'suggestions': studentProfile['suggestions'],
        'questions_programme': studentProfile['questions_programme'],
        'other_information': studentProfile['other_information'],
        'assist_areas': studentProfile['assist_areas'],
        'completed_by': studentProfile['completed_by'],
        'completed_at': studentProfile['completed_at'],
      });
    }
  }

  onSubmit() {
    this.loading.save = true;
    const value = this.studentProfileForm.value;
    value.student_id = this.id;
    value.academic_year = this.academic_year;
    value.year_level_id = this.year_level_id;
    this.studentDataService.studentProfileSave(value)
      .subscribe(response => {
        if (response.status) {
          this.loading.save = false;
          this.translateService.get('student_data.student_profile')
            .subscribe(text => {
              this.toastr.success(text.save_student_profile, code.success.success, {
                destroyByClick: true,
                duration: 2000,
                icon: 'checkmark-circle-outline',
              });
              window.location.reload();
            });
        } else {
          this.loading.save = false;
          this.error = response.message;
          this.toastr.danger(response.message);
        }
        this.loading.save = false;
        this.ref.detectChanges();
      }, error => {
        this.loading.save = false;
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
      });
  }
}
