import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {NbToastrService} from '@nebular/theme';
import {ActivatedRoute, Router} from '@angular/router';
import { code } from '../../../../../@core/data/code';
import { StudentService } from '../../../../../@core/api/student.service';
import {TranslateService} from '@ngx-translate/core';

@Component({
  selector: 'skr-achievement-edit',
  templateUrl: './achievement-edit.component.html',
  styleUrls: ['./achievement-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AchievementEditComponent implements OnInit {

  formAchievement: FormGroup;
  studentAchievementId = null;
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
        this.studentAchievementId = +params.student_achievement_id;
        this.getStudentAchievement(this.studentAchievementId);
      });
  }

  initForm() {
    this.formAchievement = new FormGroup({
      'academic_year': new FormControl(null, Validators.required),
      'period_id': new FormControl(null, Validators.required),
      'period_name': new FormControl(null, Validators.required),
      'nis': new FormControl(null, Validators.required),
      'student_name': new FormControl(null, Validators.required),
      'category': new FormControl('Achievement', Validators.required),
      'achievement_event_name': new FormControl(null, Validators.required),
      'achievement_name': new FormControl(null, Validators.required),
      'description': new FormControl(null, Validators.required),
    });
  }

  getStudentAchievement(id: number): void {
    this.loading.init = true;
    this.studentService.getAchievementDetail(id)
      .subscribe(res => {
        if (res.status) {
          const dataStudentAchievement = res.data;
          this.formAchievement.patchValue({
            academic_year: dataStudentAchievement.academic_year,
            period_id: dataStudentAchievement.period_id,
            period_name: dataStudentAchievement.period_name,
            nis: dataStudentAchievement.nis,
            student_name: dataStudentAchievement.student_name,
            achievement_year: dataStudentAchievement.achievement_year,
            achievement_event_name: dataStudentAchievement.achievement_event_name,
            achievement_name: dataStudentAchievement.achievement_name,
            description: dataStudentAchievement.description,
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
      if (this.formAchievement.invalid) return;
      this.loading.save = true;
      this.studentService.achievementUpdate(
        this.studentAchievementId,
        this.formAchievement.value)
        .subscribe(response => {
          if (response.status) {
            this.loading.save = false;
            this.translateService.get('menu_student_additional_data.achievement_edit')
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
