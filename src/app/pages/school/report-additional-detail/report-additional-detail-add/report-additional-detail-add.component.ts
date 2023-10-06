import {PERMISSION_REPORT_ADDITIONAL_DETAIL_ADD} from '../../../../@core/data/permissions';
import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {ReportCardService} from '../../../../@core/api/report-card.service';
import {code} from '../../../../@core/data/code';
import {AuthService} from '../../../../@core/api/auth.service';


@Component({
  selector: 'skr-report-additional-detail-add',
  templateUrl: './report-additional-detail-add.component.html',
  styleUrls: ['./report-additional-detail-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReportAdditionalDetailAddComponent implements OnInit {

  form: FormGroup;
  otherForm = {
    period_id: null,
    angkatan: null,
  };

  subscription = {
    save: null,
  };

  type = ['Text', 'Date', 'Checkbox'];

  loading = {
    save: false,
  };

  message = {
    error: null,
  };

  permission = {
    add: PERMISSION_REPORT_ADDITIONAL_DETAIL_ADD,
  };

  constructor(
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
    private route: ActivatedRoute,
    private router: Router,
    private reportCardService: ReportCardService,
    public authService: AuthService,
  ) {
    this.form = new FormGroup({
      academic_year: new FormControl(null, Validators.required),
      school_location_id: new FormControl(null, Validators.required),
      school_level_id: new FormControl(null, Validators.required),
      report_additional_category_id: new FormControl(null, Validators.required),
      details: new FormArray([
        new FormGroup({
          detail_name: new FormControl(null, Validators.required),
          type: new FormControl(null, Validators.required),
        }),
      ]),
    });
   }

  ngOnInit() {
  }

  onChangeAcademicYear(item) {
    this.form.controls['academic_year'].setValue(item ? item.academic_year : null);
    this.otherForm.angkatan = (item ? item.angkatan : null);
    this.otherForm.period_id = (item ? item.period_id : null);

    this.form.controls['school_level_id'].setValue(null);
    this.form.controls['school_location_id'].setValue(null);
    this.form.controls['report_additional_category_id'].setValue(null);
  }

  onChangeSchoolAndLocationLevel(item) {
    this.form.controls['school_level_id'].setValue(item ? item.school_level_id : null);
    this.form.controls['school_location_id'].setValue(item ? item.school_location_id : null);

    this.form.controls['report_additional_category_id'].setValue(null);
  }

  onChangeReportAdditionalCategory(item) {
    this.form.controls['report_additional_category_id'].setValue(item ? item.report_additional_category_id : null);
  }
  onChangeType(item, index) {
    this.getDetailsByIndex(index).controls['type'].setValue(item ? item : null);
  }

  getDetails() {
    return <FormArray> this.form.controls['details'];
  }

  getDetailsByIndex(index) {
    return (<FormGroup>this.getDetails().controls[index]);
  }

  onClickRemoveDetails() {
    this.getDetails().removeAt(this.getDetails().length - 1);
  }

  onClickAddDetails() {
    this.getDetails().push(new FormGroup({
      detail_name: new FormControl(null, Validators.required),
      type: new FormControl(null, Validators.required),
    }));
  }

  onSubmit() {
    if (this.form.invalid) {
      return;
    }
    this.loading.save = true;
    this.ref.detectChanges();
    if (this.subscription.save) {
      this.subscription.save.unsubscribe();
    }
    this.subscription.save = this.reportCardService.reportAdditionalDetailSave(this.form.value).subscribe(response => {
      if (response.status) {
        this.toastr.success('Add Report Additional Detail Data Success', 'Success');
        this.router.navigate(['../'], {relativeTo: this.route});
      } else {
        this.message.error = response.message;
        this.toastr.danger(response.message);
      }
      this.loading.save = false;
      this.ref.detectChanges();
    }, error => {
      this.message.error = code.error.internal_server_error;
      this.toastr.danger(code.error.internal_server_error, code.error.error);
      this.loading.save = false;
      this.ref.detectChanges();
    });
  }

}
