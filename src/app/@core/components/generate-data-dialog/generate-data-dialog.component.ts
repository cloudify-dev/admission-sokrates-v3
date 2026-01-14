import {Component, OnInit, ChangeDetectionStrategy, Input, ChangeDetectorRef} from '@angular/core';
import {FormArray, FormBuilder, FormControl, FormGroup} from '@angular/forms';
import {NbDialogRef, NbToastrService} from '@nebular/theme';
import {TenantService} from '../../api/tenant.service';
import {code} from '../../data/code';
import {AuthService} from '../../api/auth.service';
import {PersonnelService} from '../../api/personnel.service';

@Component({
  selector: 'skr-generate-data-dialog',
  templateUrl: './generate-data-dialog.component.html',
  styleUrls: ['./generate-data-dialog.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GenerateDataDialogComponent implements OnInit {

  @Input() personnels: Array<any>;
  personnelOutput: Array<any> = [];

  username: any;
  keys = null;
  submittedKeys = [];

  data = null;

  generatedPasswordValue = null;
  generatedUsernameValue = null;

  generateForm: FormGroup;

  loading = true;
  subscription = {
    username: null,
  };

  constructor(
      protected dialogRef: NbDialogRef<any>,
      private ref: ChangeDetectorRef,
      private formBuilder: FormBuilder,
      private personnelService: PersonnelService,
      private authService: AuthService,
      private tenantService: TenantService,
      private toastr: NbToastrService,
  ) {
  }

  ngOnInit(): void {
    this.loading = true;
    this.me();
    this.initGenerateForm();
  }

  me(): void {
    this.authService.check('generate-data-dialog')
        .subscribe(res => {
          if (res.status) {
            this.getTenantSettings(res.data.tenant_uuid, this.personnels);
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        });
  }

  getTenantSettings(tenantUuid: string, personnels: Array<any>): void {
    this.tenantService
        .getTenantSettings({
          tenant_uuid: tenantUuid,
          keys: ['generate_username', 'generate_password', 'generate_nis', 'generate_password_custom'],
        })
        .subscribe(res => {
          if (res.status) {
            this.keys = res.data;
            const generatedPassword = this.keys.find(i => i.key === 'generate_password');
            const generatedUsername = this.keys.find(i => i.key === 'generate_username');

            generatedPassword.dob = personnels[0]['date_of_birth'];
            this.submittedKeys.push(generatedPassword);

            generatedUsername.staff_name = personnels[0]['staff_name'];
            this.submittedKeys.push(generatedUsername);

            this.getPersonnelGeneratedData(this.submittedKeys);
          } else {
            this.loading = false;
            this.ref.detectChanges();
            this.toastr.danger(res.message, code.error.error);
          }
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading = false;
          this.ref.detectChanges();
        });
  }

  getPersonnelGeneratedData(keys: Array<any>): void {
    this.personnelService.getPersonnelGeneratedData(keys).subscribe(res => {
      if (res.status) {
        this.data = res.data;
        this.generatedPasswordValue = this.data.generatedPassword;
        this.generatedUsernameValue = this.data.generatedUsername;

        this.personnelOutput = [];

        this.getPersonnelFormArray().controls.forEach((item, idx) => {
          (this.getPersonnelFormArray().at(idx) as FormGroup).controls['username'].setValue(this.generatedUsernameValue);
          (this.getPersonnelFormArray().at(idx) as FormGroup).controls['password'].setValue(this.generatedPasswordValue);

          this.personnelOutput.push({
            username: this.generatedUsernameValue,
            password: this.generatedPasswordValue,
          });
        });

        this.loading = false;
        this.ref.detectChanges();
      } else {
        this.loading = false;
        this.ref.detectChanges();
        this.toastr.danger(res.message, code.error.error);
      }
      this.ref.detectChanges();
    }, err => {
      this.loading = false;
      this.toastr.danger(code.error.internal_server_error, code.error.error);
      this.ref.detectChanges();
    });
  }

  initGenerateForm() {
    this.generateForm = this.formBuilder.group({
      personnels: this.formBuilder.array([]),
    });

    this.personnels.forEach(personnel => {
      this.getPersonnelFormArray().controls.push(new FormGroup({
        username: new FormControl(null),
        password: new FormControl(null),
      }));
    });
  }

  getPersonnelFormArray(): FormArray {
    return this.generateForm.controls['personnels'] as FormArray;
  }

  close() {
    this.dialogRef.close();
  }

  onGenerateData() {
    this.dialogRef.close(this.personnelOutput);
  }

}
