import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, ViewChild} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {NbToastrService} from '@nebular/theme';
import {ActivatedRoute, Router} from '@angular/router';
import {StudentService} from '../../../../../@core/api/student.service';
import {code} from '../../../../../@core/data/code';
import {TranslateService} from '@ngx-translate/core';

@Component({
  selector: 'skr-organization-history-edit',
  templateUrl: './organization-history-edit.component.html',
  styleUrls: ['./organization-history-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrganizationHistoryEditComponent implements OnInit {

  form: FormGroup;

  loading = {
    save: false,
    init: false,
  };

  error = null;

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
        this.form.get('organization_history_id').patchValue(+params.organization_history_id);
        this.getOrganizationHistory();
      });
  }

  initForm() {
    this.form = new FormGroup({
      'organization_history_id': new FormControl(null, Validators.required),
      'academic_year': new FormControl(null, Validators.required),
      'class_name': new FormControl(null, Validators.required),
      'student_name': new FormControl(null, Validators.required),
      'organization_name': new FormControl(null, Validators.required),
      'position': new FormControl(null, Validators.required),
      'join_date': new FormControl(null, Validators.required),
      'end_date': new FormControl(null, Validators.required),
    });
  }

  getOrganizationHistory() {
    this.loading.init = true;
    this.studentService.getOrganizationHistoryDetail(this.form.get('organization_history_id').value)
      .subscribe(res => {
        if (res.status) {
          this.form.get('academic_year').patchValue(res.data.academic_year);
          this.form.get('class_name').patchValue(res.data.class_name);
          this.form.get('student_name').patchValue(res.data.student_name);
          this.form.get('join_date').patchValue(new Date(res.data.join_date));
          this.form.get('end_date').patchValue(new Date(res.data.end_date));
          this.form.get('organization_name').patchValue(res.data.organization_name);
          this.form.get('position').patchValue(res.data.position);
        } else {
          this.error = res.message;
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.init = false;
        this.ref.detectChanges();
      }, err => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.init = false;
        this.ref.detectChanges();
      });
  }

  onCancel() {
    this.router.navigate(['../../'], {relativeTo: this.route});
  }

  onSubmit($event): void {
    if ($event) {
      if (this.form.invalid) return;
      this.loading.save = true;
      this.studentService.organizationHistoryUpdate(
        this.form.get('organization_history_id').value,
        this.form.value)
        .subscribe(response => {
          if (response.status) {
            this.loading.save = false;
            this.translateService.get('menu_student_additional_data.organization_history_edit')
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
          this.toastr.danger(code.error.internal_server_error, code.error.error);
        });
    }
  }
}
