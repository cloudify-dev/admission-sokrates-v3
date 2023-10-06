import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input, OnChanges,
  OnInit,
  Output, SimpleChanges,
} from '@angular/core';
import {FormBuilder, FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../../../../../@core/data/code';
import {ExtracurricularService} from '../../../../../../@core/api/extracurricular.service';

@Component({
  selector: 'skr-activity-and-fee-form-edit',
  templateUrl: './activity-and-fee-form-edit.component.html',
  styleUrls: ['./activity-and-fee-form-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ActivityAndFeeFormEditComponent implements OnInit, OnChanges {

  @Input()
  coaches = null;

  @Input()
  schoolLocationId = null;

  @Input()
  activityAndFeeData = null;

  @Output()
  onNext = new EventEmitter();

  @Output()
  onPrev = new EventEmitter();

  loading = {
    rules: false,
  };

  subscriber = {
    rules: null,
  };

  exculStatus = [
    {status_name: 'Active'},
    {status_name: 'Inactive'},
    {status_name: 'Hold'},
  ];

  activityAndFee: FormGroup;

  exculRules: Array<any>;

  exculID = null;
  error = null;
  exculMandatory = false;
  reset = 0;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private formBuilder: FormBuilder,
    private exculService: ExtracurricularService,
    private ref: ChangeDetectorRef,
  ) {
  }

  ngOnInit(): void {
    this.initForm();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.activityAndFeeData) {
      if (this.activityAndFeeData === null) {
        return;
      }
      if (this.reset === 0) {
        this.getRules(this.schoolLocationId);
        this.patchExtracurricularActivityAndFeeData();
      }
      this.reset++;
    }
  }

  initForm(): void {
    this.activityAndFee = new FormGroup({
      mandatory: new FormControl(false),
      mandatory_value: new FormControl('No'),
      excul_rule_id: new FormControl(null, Validators.required),
      year_level_ids: new FormControl([]),
      status: new FormControl(null, Validators.required),
      coach_fee: new FormControl(0),
      equipment_fee: new FormControl(0),
      other_fee: new FormControl(0),
      venue_fee: new FormControl(0),
      total_fee: new FormControl(0),
      participation_fee: new FormControl(0),
    });
  }

  patchExtracurricularActivityAndFeeData(): void {
    if (
      this.activityAndFeeData.mandatory === true
      && this.activityAndFeeData.mandatory !== null
    ) {
      this.activityAndFee.controls['mandatory_value'].setValue('Yes');
    }

    this.activityAndFee.patchValue({
      coach_fee: this.activityAndFeeData.coach_fee,
      equipment_fee: this.activityAndFeeData.equipment_fee,
      venue_fee: this.activityAndFeeData.venue_fee,
      other_fee: this.activityAndFeeData.other_fee,
      total_fee: this.activityAndFeeData.total_fee,
      participation_fee: this.activityAndFeeData.participation_fee,
      mandatory: this.activityAndFeeData.mandatory,
      status: this.activityAndFeeData.status,
      excul_rule_id: this.activityAndFeeData.excul_rule_id,
      year_level_ids: this.activityAndFeeData.year_level_ids,
    });

    this.initExculMandatory();
  }

  getRules(schoolLocationId): void {
    if (this.subscriber.rules) {
      this.subscriber.rules.unsubscribe();
    }

    this.loading.rules = true;
    this.subscriber.rules =
      this
        .exculService
        .selectExtracurricularRuleList({
          school_location_id: schoolLocationId,
        }).subscribe(response => {
        if (response.status) {
          this.exculRules = response.data;
          this.exculRules = this.exculRules.map(i => {
            return {
              rule_id: +i.rule_id,
              rule_description: i.rule_description,
              year_level_ids: i.excul_mixed_year_level.map(j => +j.year_level_id),
            };
          });
        } else {
          this.error = response.message;
          this.toastr.danger(this.error, code.error.error);
        }
        this.loading.rules = false;
        this.ref.detectChanges();
      }, error => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(this.error, code.error.error);
        this.loading.rules = false;
        this.ref.detectChanges();
      });
  }

  onChangeExculRule(item): void {
    this.activityAndFee.controls['excul_rule_id'].setValue(item ? +item.rule_id : null);
    this.activityAndFee.controls['year_level_ids'].setValue(item ? item.year_level_ids.map(i => i.year_level_id) : []);
  }

  initExculMandatory(): void {
    if (this.activityAndFee.controls['mandatory_value'].value === 'Yes') {
      this.exculMandatory = true;
    }
  }

  onInputFee(): void {
    this.activityAndFee.controls['total_fee'].setValue(this.activityAndFee.controls['equipment_fee'].value
      + this.activityAndFee.controls['coach_fee'].value + this.activityAndFee.controls['venue_fee'].value
      + this.activityAndFee.controls['other_fee'].value);
  }

  onToggleExtracurricularMandatory(item): void {
    this.activityAndFee.controls['mandatory'].setValue(item);
  }

  onClickNext(): void {
    this.onNext.emit(this.activityAndFee.value);
  }

  onClickPrev(): void {
    this.onPrev.emit(null);
  }

}
