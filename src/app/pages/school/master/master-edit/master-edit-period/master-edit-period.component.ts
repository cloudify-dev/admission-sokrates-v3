import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {code} from '../../../../../@core/data/code';
import {NbToastrService} from '@nebular/theme';
import {AcademicService} from '../../../../../@core/api/academic.service';
import {PeriodModel} from '../../../../../@core/data/period';

@Component({
  selector: 'skr-master-edit-period',
  templateUrl: './master-edit-period.component.html',
  styleUrls: ['./master-edit-period.component.scss'],
})
export class MasterEditPeriodComponent implements OnInit {

  periodForm: FormGroup;
  dummy = [
    {
      period_id: 1,
      period_name: 'nama period satu',
      period_shortname: 'nama pendek period satu',
    },
    {
      period_id: 2,
      period_name: 'nama period dua',
      period_shortname: 'nama pendek period dua',
    },
  ];
  period: PeriodModel;
  loading = {
    get_period: false,
    save: false,
  };
  periodId: number;
  error = null;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
    private academicService: AcademicService,
  ) { }

  ngOnInit(): void {
    this.initPathwayForm();
    this.route.params
      .subscribe(params => {
        this.periodId = +params.id;

        this.getPeriod(this.periodId);
      });
  }

  initPathwayForm() {
    this.periodForm = new FormGroup({
      'period_id': new FormControl(null),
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

  getPeriod(id: number): void {
    this.loading.get_period = true;
    this.academicService.schoolMasterGetPeriodDetail(id)
      .subscribe(response => {
        if (response.status) {
          this.period = response.data;
          this.periodForm.patchValue({
            period_id: this.period.period_id,
            period_name: this.period.period_name,
            period_shortname: this.period.period_shortname,
            group_name: this.period.group_name,
          });
        } else {
          this.error = response.message;
          this.toastr.danger(this.error);
        }
        this.loading.get_period = false;
        this.ref.detectChanges();
      }, error => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(this.error);
        this.loading.get_period = false;
        this.ref.detectChanges();
      });
  }

  onCancel() {
    this.router.navigate(['../../'], {relativeTo: this.route});
  }

  onSubmitPeriod(event) {
    if (event) {
      if (this.periodForm.invalid) {
        return;
      }
      this.loading.save = true;
      this.academicService.schoolMasterUpdatePeriod(
        this.periodId,
        this.periodForm.value,
      ).subscribe(response => {
        if (response.status) {
          // console.log(response.data);
          this.toastr.success('Berhasil simpan data', 'Success');

          this.router.navigate(['../../'], {relativeTo: this.route});
        } else {
          this.error = response.message;
          this.toastr.danger(this.error);
        }
        this.loading.save = false;
        this.ref.detectChanges();
      }, error => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(this.error);
        this.loading.save = false;
        this.ref.detectChanges();
      });
    }
  }

}
