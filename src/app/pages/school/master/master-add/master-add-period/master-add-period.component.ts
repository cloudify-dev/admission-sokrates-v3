import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {AcademicService} from '../../../../../@core/api/academic.service';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../../../../@core/data/code';

@Component({
  selector: 'skr-master-add-period',
  templateUrl: './master-add-period.component.html',
  styleUrls: ['./master-add-period.component.scss'],
})
export class MasterAddPeriodComponent implements OnInit {

  periodForm: FormGroup;
  loading = {
    cancel: false,
    submit: false,
  };
  error = null;

  constructor(
    private ref: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
    private academicService: AcademicService,
    private toastr: NbToastrService,
  ) { }

  ngOnInit(): void {
    this.initPathwayForm();
  }

  initPathwayForm() {
    this.periodForm = new FormGroup({
      'period_name': new FormControl(null, {
        validators: [
          Validators.required,
        ],
      }),
      'period_shortname': new FormControl(null, {
        validators: [
          Validators.required,
        ],
      }),
      'group_name': new FormControl(null, {
        validators: [
          Validators.required,
        ],
      }),
    });
  }

  onCancel() {
    this.router.navigate(['../'], {relativeTo: this.route});
  }

  onSubmitPeriod(event) {
    if (event) {
      if (this.periodForm.invalid) {
        return;
      }
      this.loading.submit = true;
      this.academicService.schoolMasterCreatePeriod(
        this.periodForm.value,
      ).subscribe(response => {
        if (response.status) {
          // console.log(response.data);
          this.toastr.success('Berhasil simpan data', 'Success');

          this.router.navigate(['../'], {relativeTo: this.route});
        } else {
          this.error = response.message;
          this.toastr.danger(this.error);
        }
        this.loading.submit = false;
        this.ref.detectChanges();
      }, error => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(this.error);
        this.loading.submit = false;
        this.ref.detectChanges();
      });
    }
  }

}
