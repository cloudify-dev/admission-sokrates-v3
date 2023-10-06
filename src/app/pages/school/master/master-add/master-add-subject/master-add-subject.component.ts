import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {AcademicService} from '../../../../../@core/api/academic.service';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../../../../@core/data/code';

@Component({
  selector: 'skr-master-add-subject',
  templateUrl: './master-add-subject.component.html',
  styleUrls: ['./master-add-subject.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MasterAddSubjectComponent implements OnInit {
  loading = {
    submit: false,
  };
  subscription = {
    submit: null,
  };
  form: FormGroup;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private academicService: AcademicService,
  ) { }

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.form = new FormGroup({
      subject_code: new FormControl(null, Validators.required),
      subject_name: new FormControl(null, Validators.required),
      subject_description: new FormControl(null),
    });
  }

  onSubmit(): void {
    if (this.subscription.submit) {
      this.subscription.submit.unsubscribe();
    }

    this.loading.submit = true;
    this.subscription.submit =
      this
        .academicService
        .schoolMasterSubjectCreate(this.form.value)
        .subscribe(res => {
          if (res.status) {
            this.toastr.success(code.success.data_saved, code.success.success);
            this.onCancel();
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.submit = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.submit = false;
          this.ref.detectChanges();
        });
  }

  onCancel(): void {
    this.router.navigate(['../'], {relativeTo: this.route});
  }

}
