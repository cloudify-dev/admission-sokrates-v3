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
import {ExtracurricularMasterRuleModel} from '../../../../../../@core/data/extracurricular-master-rule';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../../../../../@core/data/code';
import {ExtracurricularService} from '../../../../../../@core/api/extracurricular.service';

@Component({
  selector: 'skr-activity-and-fee-form',
  templateUrl: './activity-and-fee-form.component.html',
  styleUrls: ['./activity-and-fee-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ActivityAndFeeFormComponent implements OnInit, OnChanges {

  @Input()
  coaches = [];

  @Input()
  schoolLocationId = null;

  @Output()
  onNext = new EventEmitter();

  @Output()
  onPrev = new EventEmitter();

  loading = {
    rules: false,
  };

  subscribe = {
    coaches: null,
    school_location_id: null,
    rules: null,
  };

  exculStatus = [
    {status_name: 'Active'},
    {status_name: 'Inactive'},
    {status_name: 'Hold'},
  ];

  activityAndFee: FormGroup;
  exculRules: Array<ExtracurricularMasterRuleModel>;

  error = null;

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
    this.activityAndFee.controls['coach_fee'].setValue(0);
    this.getRules(this.schoolLocationId);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.schoolLocationId) {
      this.getRules(this.schoolLocationId);
    }
  }

  initForm(): void {
    this.activityAndFee = new FormGroup({
      mandatory: new FormControl(false),
      excul_rule_id: new FormControl(null, Validators.required),
      year_level_ids: new FormControl([]),
      excul_mixed_ids: new FormControl([]),
      status: new FormControl(null, Validators.required),
      coach_fee: new FormControl(null),
      equipment_fee: new FormControl(null),
      other_fee: new FormControl(null),
      venue_fee: new FormControl(null),
      total_fee: new FormControl(null),
      participation_fee: new FormControl(null),
    });
  }

  getRules(schoolLocationId): void {
    if (!schoolLocationId) {
      return;
    }

    if (this.subscribe.rules) {
      this.subscribe.rules.unsubscribe();
    }

    this.loading.rules = true;
    this.subscribe.rules =
      this
        .exculService
        .selectExtracurricularRuleList({
          school_location_id: +schoolLocationId,
        }).subscribe(response => {
        if (response.status) {
          this.exculRules = response.data;
        } else {
          this.toastr.danger(response.message, code.error.error);
        }
        this.loading.rules = false;
        this.ref.detectChanges();
      }, error => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.rules = false;
        this.ref.detectChanges();
      });
  }

  onChangeExculRule(item): void {
    this.activityAndFee.controls['year_level_ids'].setValue(item ? item.excul_mixed_year_level.map(i => i.year_level_id) : []);
    this.activityAndFee.controls['excul_mixed_ids'].setValue(item ? item.excul_mixed_year_level.map(i => i.excul_mixed_id) : []);
  }

  onInputFee(): void {
    this.activityAndFee.controls['total_fee'].setValue(this.activityAndFee.controls['equipment_fee'].value
      + this.activityAndFee.controls['coach_fee'].value + this.activityAndFee.controls['venue_fee'].value
      + this.activityAndFee.controls['other_fee'].value);
  }

  onToggleExtracurricularMandatory(status): void {
    this.activityAndFee.controls['mandatory'].setValue(status);
  }

  onClickNext(): void {
    this.onNext.emit(this.activityAndFee.value);
  }

  onClickPrev(): void {
    this.onPrev.emit(null);
  }

}
