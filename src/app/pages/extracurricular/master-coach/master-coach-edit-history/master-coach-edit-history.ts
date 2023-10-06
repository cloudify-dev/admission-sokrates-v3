import {NbToastrService} from '@nebular/theme';
import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormArray, FormControl, FormGroup} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {TranslateService} from '@ngx-translate/core';
import {ExtracurricularService} from '../../../../@core/api/extracurricular.service';
import {code} from '../../../../@core/data/code';
import {MasterCoachHistoryModel} from '../../../../@core/data/master-coach-history';
import {AcademicService} from '../../../../@core/api/academic.service';
import * as moment from 'moment';

@Component({
  selector: 'skr-coach-edit-history',
  templateUrl: './master-coach-edit-history.html',
  styleUrls: ['./master-coach-edit-history.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MasterCoachEditHistoryComponent implements OnInit {

  error = null;

  coachId: number;
  form: FormGroup;

  joinDate = null;
  endDate = null;

  coachHistory = [];

  loading = {
    gettingData: false,
    buttonSaving: {},
  };

  constructor(
    private route: ActivatedRoute,
    private translate: TranslateService,
    private toastr: NbToastrService,
    private extracurricularService: ExtracurricularService,
    private academicService: AcademicService,
    private ref: ChangeDetectorRef,
    private router: Router,
  ) {
  }

  ngOnInit() {
    this.initForm();
    this.route.params.subscribe(params => {
      this.coachId = +params.id;
      this.getCoachHistoryData();
    });
  }

  initForm(): void {
    this.form = new FormGroup({
      coach_history: new FormArray([]),
    });
  }

  getCoachHistoryData() {
    this.loading.gettingData = true;
    this.ref.detectChanges();
    this.extracurricularService.masterCoachDetail(this.coachId).subscribe(response => {
      if (response.status) {
        if (response.data.coach_history) {
          for (const data of response.data.coach_history) {
            this.getHistoryData().push(this.AddFormGroup());
            const historyData = {
              school: data.school,
              coaching_as: +data.coaching_as,
              extracurricular: data.extracurricular_name,
              school_level_id: data.school_level_id,
              join_date: new Date(data.join_date),
              join_date_label: moment(new Date(data.join_date)).format('MMM DD, YYYY'),
              end_date: new Date(data.end_date),
              end_date_label: moment(new Date(data.end_date)).format('MMM DD, YYYY'),
              coach_history_id: data.coach_history_id,
              coach_history_uuid: data.coach_history_uuid,
            };
            this.coachHistory.push(historyData);
          }
          this.getHistoryData().patchValue(this.coachHistory);
        }
      } else {
        this.error = response.message;
        this.toastr.danger(response.message);
      }
      this.loading.gettingData = false;
      this.ref.detectChanges();
    }, error => {
      this.error = code.error.internal_server_error;
      this.toastr.danger(code.error.internal_server_error, code.error.error);
      this.loading.gettingData = false;
      this.ref.detectChanges();
    });
  }

  getHistoryData() {
    return <FormArray>this.form.controls['coach_history'];
  }

  onChangeSchoolLevel(item, rowIndex) {
    const coachHistory = this.form.get('coach_history') as FormArray;
    coachHistory.at(rowIndex).get('school_level_id').setValue(item ? +item.school_level_id : null);
  }

  onChangeJoinDate(item, index): void {
    const coachHistory = this.form.get('coach_history') as FormArray;
    // coachHistory.at(index).get('join_date').setValue(moment(new Date(item)).format('MMM DD, YYYY'));
    coachHistory.at(index).get('join_date').setValue(moment(new Date(item)).toISOString());
  }

  onChangeEndDate(item, index): void {
    const coachHistory = this.form.get('coach_history') as FormArray;
    // coachHistory.at(index).get('end_date').setValue(moment(new Date(item)).format('MMM DD, YYYY'));
    coachHistory.at(index).get('end_date').setValue(moment(new Date(item)).toISOString());
  }

  validateJoinHistory(): boolean {
    const startCoachHistory = this.form.get('join_date');
    const endCoachHistory = this.form.get('end_date');

    return startCoachHistory > endCoachHistory || endCoachHistory < startCoachHistory;
  }

  onChangeExcul(item, rowIndex) {
    const coachingAs = this.form.get('coach_history') as FormArray;
    coachingAs.at(rowIndex).get('coaching_as').setValue(item ? +item.category_id : null);
  }

  AddFormGroup() {
    return new FormGroup({
      school: new FormControl(null),
      coaching_as: new FormControl(null),
      extracurricular: new FormControl(null),
      school_level_id: new FormControl(null),
      join_date: new FormControl(null),
      end_date: new FormControl(null),
      coach_history_id: new FormControl(null),
      coach_history_uuid: new FormControl(null),
    });
  }

  onClickSave(value) {

    if (this.form.invalid) {
      return;
    }

    const coachHistoryId = this.form.get('coach_history') as FormArray;

    this.loading.buttonSaving[value] = true;
    this.ref.detectChanges();
    this.extracurricularService.masterCoachHistoryUpdate(
      coachHistoryId.at(value).get('coach_history_id').value,
      <MasterCoachHistoryModel>this.getHistoryData().controls[value].value)
      .subscribe(response => {
      if (response.status) {
        this.toastr.success('Edit Coach History Data Success', 'Success');
      } else {
        this.error = response.message;
        this.toastr.danger(response.message);
      }
      this.loading.buttonSaving[value] = false;
      this.ref.detectChanges();
    }, error => {
      this.error = code.error.internal_server_error;
      this.toastr.danger(code.error.internal_server_error, code.error.error);
      this.loading.buttonSaving[value] = false;
      this.ref.detectChanges();
    });
  }

}
