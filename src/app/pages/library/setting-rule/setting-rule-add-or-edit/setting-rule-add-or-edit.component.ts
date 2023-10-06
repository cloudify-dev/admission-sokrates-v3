import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {ApiModel} from '../../../../@core/data/api';
import {UniformModel} from '../../../../@core/data/store-uniform';
import {code} from '../../../../@core/data/code';
import {ActivatedRoute, Router} from '@angular/router';
import {LibraryService} from '../../../../@core/api/library.service';
import {LibrarySettingRuleModel} from '../../../../@core/data/library-setting-rule';
import {NbToastrService} from '@nebular/theme';

@Component({
  selector: 'skr-setting-rule-add-or-edit',
  templateUrl: './setting-rule-add-or-edit.component.html',
  styleUrls: ['./setting-rule-add-or-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SettingRuleAddOrEditComponent implements OnInit {

  settingRuleForm: FormGroup;
  settingRule: Array<LibrarySettingRuleModel>;
  totalSettingIndex = 0;
  error = null;
  arrayValues = [];

  loading = {
    get_detail: false,
    save: false,
    getSettingRuleList: false,
  };

  subscriber = {
    getSettingRuleList: null,
  };

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private libraryService: LibraryService,
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
  ) { }

  ngOnInit(): void {
    this.initForm();
    this.getSettingRuleList();
  }

  initForm(): void {
    this.settingRuleForm = new FormGroup({
      rules: new FormArray([]),
    });
    const rules = this.onGetRules();
    rules.push(this.onPushRules());
  }

  getSettingRuleList(): void {
    this.loading.getSettingRuleList = true;
    if (this.subscriber.getSettingRuleList) {
      this.subscriber.getSettingRuleList.unsubscribe();
    }

    this.subscriber.getSettingRuleList = this.libraryService.settingRuleList().subscribe(res => {
      if (res.status) {
        this.settingRule = res.data;

        this.totalSettingIndex = this.settingRule.length;
        for (let tableIndex = 1; tableIndex < this.settingRule.length; tableIndex++) {
          this.onClickAddRules();
        }

        let settingIndex = 0;
        for (const settingValue of this.settingRule) {
          this.onGetRules().at(settingIndex).get('setting_id').setValue(settingValue.setting_id);
          this.onGetRules().at(settingIndex).get('role_id').setValue(settingValue.role_id);
          this.onGetRules().at(settingIndex).get('role_name').setValue(settingValue.role_name);
          this.onGetRules().at(settingIndex).get('max_day_borrowed').setValue(settingValue.max_day_borrowed);
          this.onGetRules().at(settingIndex).get('max_book_borrowed').setValue(settingValue.max_book_borrowed);
          this.onGetRules().at(settingIndex).get('fine_perday').setValue(settingValue.fine_perday);
          this.onGetRules().at(settingIndex).get('max_fee').setValue(settingValue.max_fee);
          this.onGetRules().at(settingIndex).get('is_new').setValue(false);

          settingIndex++;
        }
      } else {
        this.toastr.danger(res.message, code.error.error);
      }
      this.loading.getSettingRuleList = false;
      this.ref.detectChanges();
    }, err => {
      this.loading.getSettingRuleList = false;
      this.toastr.danger(code.error.internal_server_error, code.error.error);
      this.ref.detectChanges();
    });
  }

  onChangeRoleName(item, settingIndex): void {
    this.onGetRules().at(settingIndex).get('role_id').setValue(item ? item.role_id : null);
    this.onGetRules().at(settingIndex).get('role_name').setValue(item ? item.role_name : null);

    this.ref.detectChanges();
  }

  onInputMaxDayBorrowed(): void {
    this.ref.detectChanges();
  }

  onInputMaxBookBorrowed(): void {
    this.ref.detectChanges();
  }

  onInputFinePerDay(): void {
    this.ref.detectChanges();
  }

  onInputMaxFee(): void {
    this.ref.detectChanges();
  }

  onGetRules(): FormArray {
    return this.settingRuleForm.get('rules') as FormArray;
  }

  onPushRules(): FormGroup {
    return new FormGroup({
      setting_id: new FormControl(null),
      role_id: new FormControl(null, Validators.required),
      role_name: new FormControl(null, Validators.required),
      max_day_borrowed: new FormControl(null, Validators.required),
      max_book_borrowed: new FormControl(null, Validators.required),
      fine_perday: new FormControl(null, Validators.required),
      max_fee: new FormControl(null, Validators.required),
      is_new: new FormControl(true),
    });
  }

  onClickAddRules(): void {
    this.onGetRules().push(this.onPushRules());
  }

  onClickRemoveRules(ruleIndex): void {
    this.onGetRules().removeAt(ruleIndex);
  }

  onCancel(): void {
    this.router.navigate(['../'], {relativeTo: this.route});
  }

  onSubmit(): void {
    // console.log(this.settingRuleForm.value);
    this.loading.save = true;

    for (const settingRuleFormValue of this.settingRuleForm.value.rules) {
      if (this.settingRuleForm.value.rules) {
        this.arrayValues.push(settingRuleFormValue);
      }
    }

    this.libraryService.settingRuleAddOrEdit(this.arrayValues).subscribe((response: ApiModel<Array<LibrarySettingRuleModel>>) => {
      if (response.status) {
        this.toastr.success('[Rules] Added and/or Edited!', code.success.success);
        this.onCancel();
      } else {
        this.error = response.message;
        this.toastr.danger(response.message, code.error.error);
      }
      this.loading.save = false;
    }, (error) => {
      this.loading.save = false;
      this.error = code.error.internal_server_error;
      this.toastr.danger(this.error, code.error.error);
    });
  }

}
