import {ChangeDetectionStrategy, Component, Input, OnChanges, OnInit, Output} from '@angular/core';
import {AcademicService} from '../../../../@core/api/academic.service';
import {NbToastrService} from '@nebular/theme';
import { EventEmitter } from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {SchoolLevelModel} from '../../../../@core/data/school-level';
import {SchoolModel} from '../../../../@core/data/school';

@Component({
  selector: 'skr-academic-data-setting',
  templateUrl: './academic-data-setting.component.html',
  styleUrls: ['./academic-data-setting.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AcademicDataSettingComponent implements OnInit, OnChanges {

  @Input()
  loading = false;

  @Input()
  resetFormTrigger = 0;

  @Output()
  onNext = new EventEmitter();

  error = null;

  settingForm: FormGroup;

  constructor(
    private academicService: AcademicService,
    private toastr: NbToastrService,
  ) { }

  ngOnInit(): void {
    this.initForm();
  }

  initForm() {
    this.settingForm = new FormGroup({
      'setting_toggle': new FormControl('by_school_level', Validators.required),
      'schools': new FormControl([], Validators.required),
      'school_ids': new FormControl([], Validators.required),
      'school_levels': new FormControl([], Validators.required),
      'school_level_ids': new FormControl([], Validators.required),
      'angkatan': new FormControl(null),
    });
  }

  onCheckSettingToggle(item) {
    this.settingForm.controls['setting_toggle'].setValue(item ? 'by_school' : 'by_school_level');

    this.settingForm.controls['schools'].setValue([]);
    this.settingForm.controls['school_ids'].setValue([]);
    this.settingForm.controls['school_levels'].setValue([]);
    this.settingForm.controls['school_level_ids'].setValue([]);
    this.settingForm.controls['angkatan'].setValue('');
  }

  onInputAngkatan(item) {
    this.settingForm.controls['angkatan'].setValue(item);
  }

  onChangeSchoolLevel(item: SchoolLevelModel[]) {
    this.settingForm.controls['school_levels'].setValue(item);
    this.settingForm.controls['school_level_ids'].setValue(item ? item.map(i => i.school_level_id) : []);

    if (this.settingForm.get('setting_toggle').value === 'by_school_level') {
      this.settingForm.controls['schools'].setValue([]);
      this.settingForm.controls['school_ids'].setValue([]);
    }
  }

  onChangeSchool(item: SchoolModel[]) {
    this.settingForm.controls['schools'].setValue(item);
    this.settingForm.controls['school_ids'].setValue(item ? item.map(i => i.school_id) : []);

    if (this.settingForm.get('setting_toggle').value === 'by_school') {
      this.settingForm.controls['school_levels'].setValue([]);
      this.settingForm.controls['school_level_ids'].setValue([]);
    }
  }

  onClickNext() {
    this.onNext.emit(this.settingForm.value);
  }

  ngOnChanges(changes): void {
    if (changes.resetFormTrigger) {
      this.initForm();
    }
  }
}
