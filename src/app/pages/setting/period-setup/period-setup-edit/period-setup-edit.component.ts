import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef} from '@angular/core';
import {SettingService} from '../../../../@core/api/setting.service';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {code} from '../../../../@core/data/code';
import * as moment from 'moment';

@Component({
  selector: 'skr-period-setup-edit',
  templateUrl: './period-setup-edit.component.html',
  styleUrls: ['./period-setup-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PeriodSetupEditComponent implements OnInit {

  loading = {
    init: false,
    save: false,
  };

  subscription = {
    init: null,
    save: null,
  };

  constructor(
    private settingService: SettingService,
    private route: ActivatedRoute,
    private router: Router,
    private toaster: NbToastrService,
    private cd: ChangeDetectorRef,
    private modal: NgbModal,
    private toastr: NbToastrService,
  ) { }

  ngOnInit(): void {
    this.getParams();
  }
  id: number;
  data = null;
  form: FormGroup;

  getParams(): void {
    this.route.params.subscribe( params => {
      this.initForm();
      this.id = params['id'];
      this.getData();
    });
  }

  initForm(): void {
    this.form = new FormGroup({
      academic_year: new FormControl({disabled: true, value: null}, Validators.required),
      period_name: new FormControl({disabled: true, value: null}, Validators.required),
      school_name: new FormControl({disabled: true, value: null}, Validators.required),
      school_level_name: new FormControl({disabled: true, value: null}, Validators.required),
      school_location_name: new FormControl({disabled: true, value: null}, Validators.required),
      year_level_name: new FormControl({disabled: true, value: null}, Validators.required),
      module_name: new FormControl({disabled: true, value: null}, Validators.required),
      date_start: new FormControl(null, Validators.required),
      date_start_label: new FormControl(null, Validators.required),
      date_end: new FormControl(null, Validators.required),
      date_end_label: new FormControl(null, Validators.required),
      start_time: new FormControl(null, Validators.required),
      start_time_label: new FormControl(null, Validators.required),
      end_time: new FormControl(null, Validators.required),
      end_time_label: new FormControl(null, Validators.required),
    });
  }

  getData(): void {
    if (this.subscription.init) {
      this.subscription.init.unsubsribe();
    }

    this.loading.init = true;
    this.subscription.init =
      this
        .settingService
        .periodSetupDetail(this.id)
        .subscribe((res: any) => {
          if (res.status) {
            this.data = res.data;
            this.patchValue();
            this.cd.detectChanges();
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.init = false;
          this.cd.detectChanges();
        }, err => {
          this.toaster.danger(code.error.internal_server_error, code.error.error);
          this.loading.init = false;
          this.cd.detectChanges();
        });
  }

  patchValue(): void {
    this.form.patchValue({
      academic_year: this.data ? this.data.academic_year : null,
      period_name: this.data ? this.data.period_name : null,
      school_name: this.data ? this.data.school_name : null,
      school_level_name: this.data ? this.data.school_level_name : null,
      school_location_name : this.data ? this.data.school_location_name : null,
      year_level_name: this.data ? this.data.year_level_name : null,
      module_name: this.data ? this.data.module_name : null,
      date_start: this.data ? new Date(this.data.date_start) : null,
      date_start_label: this.data ? moment(new Date(this.data.date_start)).format('MMM, DD YYYY') : null,
      date_end: this.data ? new Date(this.data.date_end) : null,
      date_end_label: this.data ? moment(new Date(this.data.date_end)).format('MMM, DD YYYY') : null,
      start_time: this.data ? new Date(this.data.date_start) : null,
      start_time_label: this.data ? moment(new Date(this.data.date_start)).format('HH:mm') : null,
      end_time: this.data ? new Date(this.data.date_end) : null,
      end_time_label: this.data ? moment(new Date(this.data.date_end)).format('HH:mm') : null,
  });
  }

  onChangeStartDate(item): void {
    this.form.controls['start_date'].setValue(item ? new Date(item) : null);
    this.form.controls['start_date_label'].setValue(item ? moment(new Date(item)).format('MMM, DD YYYY') : null);
  }
  onChangeEndDate(item): void {
    this.form.controls['end_date'].setValue(item ? new Date(item) : null);
    this.form.controls['end_date_label'].setValue(item ? moment(new Date(item)).format('MMM, DD YYYY') : null);
  }

  onChangeStartTime(item): void {
    this.form.controls['start_time'].setValue(item ? new Date(item.time) : null);
    this.form.controls['start_time_label'].setValue(item ? moment(new Date(item.time)).format('HH:mm') : null);
  }
  onChangeEndTime(item): void {
    this.form.controls['end_time'].setValue(item ? new Date(item.time) : null);
    this.form.controls['end_time_label'].setValue(item ? moment(new Date(item.time)).format('HH:mm') : null);

  }

  onClickEdit(): void {
    if (this.subscription.save) {
      this.subscription.save.unsubscribe();
    }
    this.loading.save = true;
    this.subscription.save =
      this.settingService.periodSetupEdit(this.id, this.form.value)
        .subscribe((res: any) => {
          if (res.status) {
            this.data = res.data;
            this.toaster.success(code.success.data_saved, code.success.success);
            this.router.navigate(['../../'], {relativeTo: this.route});
            this.cd.detectChanges();
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.save = false;
          this.cd.detectChanges();
        }, err => {
          this.toaster.danger(code.error.internal_server_error, code.error.error);
          this.loading.save = false;
          this.cd.detectChanges();
        });
  }


}
