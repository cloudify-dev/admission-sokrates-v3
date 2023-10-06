import {AuthService} from '../../../../@core/api/auth.service';
import {PERMISSION_REPORT_ADDITIONAL_DETAIL_EDIT} from '../../../../@core/data/permissions';
import {ReportCardService} from '../../../../@core/api/report-card.service';
import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../../../@core/data/code';

@Component({
  selector: 'skr-report-additional-detail-edit',
  templateUrl: './report-additional-detail-edit.component.html',
  styleUrls: ['./report-additional-detail-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReportAdditionalDetailEditComponent implements OnInit {

  form: FormGroup;
  otherForm = {
    period_id: null,
    angkatan: null,
  };
  reportId = null;
  datas = null;

  subscription = {
    loadData: null,
    save: null,
  };

  type = ['Text', 'Date', 'Checkbox'];

  deletedDetails = [];

  loading = {
    loadData: false,
    save: false,
  };

  message = {
    error: null,
  };

  permission = {
    edit: PERMISSION_REPORT_ADDITIONAL_DETAIL_EDIT,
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
      academic_year: new FormControl({value: null, disabled: true}),
      school_location_name: new FormControl({value: null, disabled: true}),
      year_levels: new FormControl({value: null, disabled: true}),
      // report_additional_mapping_ids: new FormArray([]),
      category_name: new FormControl({value: null, disabled: true}),
      detail_name: new FormControl(null, Validators.required),
      type: new FormControl(null, Validators.required),
      // details: new FormArray([], Validators.required),
    });
   }

   ngOnInit() {
    this.route.params
    .subscribe(params => {
      this.reportId = +params.id;
      this.getReportAdditionalDetail();
    });
  }

  getReportAdditionalDetail(): void {
    this.loading.loadData = true;
    if (this.subscription.loadData) {
      this.subscription.loadData.unsubscribe();
    }
    this.subscription.loadData = this.reportCardService.reportAdditionalDetailDetail(this.reportId).subscribe(response => {
      if (response.status) {
        this.datas = response.data;
        this.form.patchValue({
          academic_year: this.datas.academic_year,
          school_location_name: this.datas.school_location_name,
          year_levels: this.datas.year_levels.join(', '),
          category_name: this.datas.category_name,
          detail_name: this.datas.detail_name,
        });
        if (this.datas.is_radio) {
          this.form.controls['type'].setValue('Checkbox');
        } else if (this.datas.is_text) {
          this.form.controls['type'].setValue('Text');
        } else if (this.datas.is_date) {
          this.form.controls['type'].setValue('Date');
        }
      } else {
        this.message.error = response.message;
        this.toastr.danger(response.message);
      }
      this.loading.loadData = false;
      this.ref.detectChanges();
    }, error => {
      this.message.error = code.error.internal_server_error;
      this.toastr.danger(code.error.internal_server_error, code.error.error);
      this.loading.loadData = false;
      this.ref.detectChanges();
    });
  }

  onChangeType(item) {
    this.form.controls['type'].setValue(item || null);
    // this.getDetailsByIndex(index).controls['type'].setValue(item ? item : null);
  }

  getDetails() {
    return <FormArray> this.form.controls['details'];
  }

  getDetailsByIndex(index) {
    return (<FormGroup>this.getDetails().controls[index]);
  }

  onClickRemoveDetails() {
    const deleted = this.getDetailsByIndex(this.getDetails().length - 1).value.report_additional_detail_id;
    if (deleted) {
      this.deletedDetails.push(deleted);
    }
    this.getDetails().removeAt(this.getDetails().length - 1);
  }

  onClickAddDetails() {
    this.getDetails().push(new FormGroup({
      report_additional_detail_id: new FormControl(null),
      detail_name: new FormControl(null, Validators.required),
      old: new FormControl(null),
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
    this.subscription.save = this.reportCardService.reportAdditionalDetailUpdate(this.reportId, {
      ...this.form.value,
      // deleted_details: this.deletedDetails,
    })
   .subscribe(
     (response: any) => {
       if (response.status) {
         this.loading.loadData = false;
         this.toastr.success('Edit Report Additional Detail Data Success', 'Success');
         this.router.navigate([`../../`], {relativeTo: this.route});
       } else {
         this.loading.loadData = false;
         this.toastr.danger(response.message, 'Error');
       }
       this.ref.detectChanges();
     }, err => {
      this.message.error = code.error.internal_server_error;
      this.toastr.danger(code.error.internal_server_error);
      this.loading.save = false;
      this.ref.detectChanges();
     });
  }
}
