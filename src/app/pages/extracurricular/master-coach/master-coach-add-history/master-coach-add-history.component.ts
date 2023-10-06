import {ExtracurricularService} from '../../../../@core/api/extracurricular.service';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {NbToastrService} from '@nebular/theme';
import {TranslateService} from '@ngx-translate/core';
import {ActivatedRoute, Router} from '@angular/router';
import {code} from '../../../../@core/data/code';
import {AcademicService} from '../../../../@core/api/academic.service';
import * as moment from 'moment';

@Component({
  selector: 'skr-coach-add-history',
  templateUrl: './master-coach-add-history.component.html',
  styleUrls: ['./master-coach-add-history.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MasterCoachAddHistoryComponent implements OnInit {

  error = null;

  coachId: number;
  form: FormGroup;

  coach_history = [];

  loading = {
    save: false,
  };

  constructor(
    private toastr: NbToastrService,
    private translate: TranslateService,
    private route: ActivatedRoute,
    private router: Router,
    private extracurricularService: ExtracurricularService,
    private academicService: AcademicService,
    private ref: ChangeDetectorRef,
  ) {
  }

  ngOnInit() {
    this.initForm();
    this.route.params
      .subscribe(params => {
        this.coachId = +params.id;
      });
  }

  initForm(): void  {
    this.form = new FormGroup({
      coach_history: new FormArray([]),
    });
  }

  onClickAdd() {
    this.getHistoryData().push(this.AddFormGroup());
  }

  onClickRemove() {
    this.getHistoryData().removeAt(this.getHistoryData().length - 1);
  }

  getHistoryData() {
    return <FormArray>this.form.controls['coach_history'];
  }

  onChangeSchoolLevel(item, rowIndex) {
    const coachHistory = this.form.get('coach_history') as FormArray;
    coachHistory.at(rowIndex).get('school_level_id').setValue(item ? +item.school_level_id : null);
  }

  onChangeExcul(item, rowIndex) {
    const coachingAs = this.form.get('coach_history') as FormArray;
    coachingAs.at(rowIndex).get('coaching_as').setValue(item ? +item.category_id : null);
  }

  onChangeJoinDate(item, index): void {
    const coachHistory = this.form.get('coach_history') as FormArray;
    coachHistory.at(index).get('join_date').setValue(moment(new Date(item)).format('MMM DD, YYYY'));
  }

  onChangeEndDate(item, index): void {
    const coachHistory = this.form.get('coach_history') as FormArray;
    coachHistory.at(index).get('end_date').setValue(moment(new Date(item)).format('MMM DD, YYYY'));
  }

  AddFormGroup() {
    return new FormGroup({
      school: new FormControl(null, Validators.required),
      coaching_as: new FormControl(null, Validators.required),
      extracurricular_name: new FormControl(null, Validators.required),
      school_level_id: new FormControl(null, Validators.required),
      join_date: new FormControl(null, Validators.required),
      end_date: new FormControl(null, Validators.required),
    });
  }

  onClickSave() {
    if (this.form.invalid) {
      return;
    }
    this.loading.save = true;
    this.ref.detectChanges();
    this.extracurricularService.masterCoachHistoryCreate(this.coachId, this.form.value).subscribe(response => {
      if (response.status) {
        this.toastr.success('Add Coach History Data Success', 'Success');
        this.router.navigate(['../profile'], {relativeTo: this.route});
      } else {
        this.error = response.message;
        this.toastr.danger(response.message);
      }
      this.loading.save = false;
    }, error => {
      this.error = code.error.internal_server_error;
      this.toastr.danger(code.error.internal_server_error, code.error.error);
      this.loading.save = false;
    });
  }

}
