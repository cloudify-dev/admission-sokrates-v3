import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {AcademicService} from '../../../../../@core/api/academic.service';
import {code} from '../../../../../@core/data/code';

@Component({
  selector: 'skr-master-edit-subject',
  templateUrl: './master-edit-subject.component.html',
  styleUrls: ['./master-edit-subject.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MasterEditSubjectComponent implements OnInit {

  id = null;
  data = null;

  loading = {
    init: false,
    submit: false,
  };

  subscription = {
    init: null,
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
    this.getParams();
  }

  getParams(): void {
    this.route.params.subscribe(params => {
      this.id = +params.id;
      this.getSubject();
    });
  }

  initForm(): void {
    this.form = new FormGroup({
      subject_code: new FormControl(null, Validators.required),
      subject_name: new FormControl(null, Validators.required),
      subject_description: new FormControl(null),
    });
  }

  getSubject(): void {
    if (this.subscription.init) {
      this.subscription.init.unsubscribe();
    }

    this.loading.init = true;
    this.subscription.init =
      this
        .academicService
        .schoolMasterSubjectDetail(this.id)
        .subscribe(res => {
          if (res.status) {
            this.data = res.data;
            this.form.patchValue({
              subject_code: this.data ? this.data.subject_code : null,
              subject_name: this.data ? this.data.subject_name : null,
              subject_description: this.data ? this.data.subject_description : null,
            });
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.init = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.init = false;
          this.ref.detectChanges();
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
        .schoolMasterSubjectUpdate(this.id, this.form.value)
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
    this.router.navigate(['../../'], {relativeTo: this.route});
  }


}
