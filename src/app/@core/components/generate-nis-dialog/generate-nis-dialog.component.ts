import {ChangeDetectionStrategy, ChangeDetectorRef, Component, Input, OnInit} from '@angular/core';
import {FormArray, FormBuilder, FormControl, FormGroup} from '@angular/forms';
import {NbDialogRef, NbToastrService} from '@nebular/theme';
import {StudentDataService} from '../../api/student-data.service';
import {code} from '../../data/code';
import {AuthService} from '../../api/auth.service';
import {TenantService} from '../../api/tenant.service';

@Component({
  selector: 'skr-generate-nis-dialog',
  templateUrl: './generate-nis-dialog.component.html',
  styleUrls: ['./generate-nis-dialog.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GenerateNisDialogComponent implements OnInit {

  @Input() students: Array<any>;
  studentsOutput: Array<any> = [];

  @Input() show_nis = false;

  schoolLocationIds = [];
  username: any;
  nis: any;
  keys = null;
  submittedKeys = [];

  data = null;

  generatedPasswordValue = null;
  generatedUsernameValue = null;
  nisValue: any;

  generateForm: FormGroup;

  loading = true;
  subscription = {
    username: null,
  };

  constructor(
    protected dialogRef: NbDialogRef<any>,
    private ref: ChangeDetectorRef,
    private formBuilder: FormBuilder,
    private studentService: StudentDataService,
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
    this.authService.check('generate-nis-dialog')
      .subscribe(res => {
        if (res.status) {
          this.generateData(res.data.tenant_uuid);
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.ref.detectChanges();
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
      });
  }

  generateData(tenantUuid: string): void {
    // console.log('STUDENTS', this.students);
    const schoolLocationIds = this.students.reduce((array, student) => {
      array[student.enroll_school_location_id] = student.enroll_school_location_id;
      return array;
    }, []);

    this.schoolLocationIds = Object.keys(schoolLocationIds).map(function (index) {
      return schoolLocationIds[index];
    });

    // const mapStudent = this.students.reduce(
    //   (array, student) => Object.assign(array, {
    //       [student.student_name]: student.student_name.toLowerCase().split(' ').join('_'),
    //     },
    //   ), {});
    //
    // this.usernameValue = Object.keys(mapStudent).map(function (index) {
    //   return mapStudent[index];
    // });

    // console.log('STUDENTS', this.students);
    // password
    this.getTenantSettings(tenantUuid, this.students);
  }

  getTenantSettings(tenantUuid: string, students: Array<any>): void {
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

          generatedPassword.dob = students[0]['date_of_birth'];
          this.submittedKeys.push(generatedPassword);

          generatedUsername.student_name = students[0]['student_name'];
          this.submittedKeys.push(generatedUsername);

          this.getStudentGeneratedData(this.submittedKeys);

          // console.log(generatedPassword);
          // console.log(generatedUsername);
          // console.log(this.submittedKeys);
        } else {
          this.loading = false;
          this.ref.detectChanges();
          this.toastr.danger(res.message, code.error.error);
        }
        this.ref.detectChanges();
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading = false;
        this.ref.detectChanges();
      });
  }

  getStudentGeneratedData(keys: Array<any>): void {
    this.studentService.getStudentGeneratedData(keys).subscribe(res => {
      if (res.status) {
        // console.log(res.data);
        this.data = res.data;
        this.generatedPasswordValue = this.data.generatedPassword;
        this.generatedUsernameValue = this.data.generatedUsername;
        // console.log('RESPONSE', this.generatedPasswordValue);
        // console.log('RESPONSE', this.generatedUsernameValue);
        this.getMaximumData();
      } else {
        this.loading = false;
        this.ref.detectChanges();
        this.toastr.danger(res.message, code.error.error);
      }
      this.ref.detectChanges();
    }, err => {
      this.toastr.danger(code.error.internal_server_error, code.error.error);
      this.loading = false;
      this.ref.detectChanges();
    });
  }

  initGenerateForm() {
    this.generateForm = this.formBuilder.group({
      students: this.formBuilder.array([]),
    });

    this.students.forEach(student => {
      this.getStudentFormArray().controls.push(new FormGroup({
        nis: new FormControl(null),
        username: new FormControl(null),
        password: new FormControl(null),
      }));
    });
  }

  getStudentFormArray(): FormArray {
    return this.generateForm.controls['students'] as FormArray;
  }

  close() {
    this.dialogRef.close();
  }

  onGenerateData() {
    this.dialogRef.close(this.studentsOutput);
  }

  getMaximumData() {
    this.studentService.getMaximumData({
      school_location_ids: this.schoolLocationIds,
      all: false,
    })
      .subscribe((response: any) => {
        if (response.status) {
          this.nisValue = response.data.nis;

          if (this.nisValue) {
            this.onGenerateIncrementData(this.nisValue.toString(), 'nis');
          }
        }
        this.loading = false;
        this.ref.detectChanges();
      }, err => {
        this.loading = false;
        this.ref.detectChanges();
      });
  }

  onGenerateIncrementData(value, type) {
    this.studentsOutput = [];
    const count_number = value.match(/\d*$/);
    if (type === 'nis') {

      this.getStudentFormArray().controls.forEach((item, idx) => {

        let nis = 'SOKRATES0001';
        if (this.nisValue) {
          nis = value.substr(0, count_number.index) + GenerateNisDialogComponent.dynamicPadNumber((Number(count_number[0]) + (idx + 1)), length);
        }

        (this.getStudentFormArray().at(idx) as FormGroup).controls['nis'].setValue(nis);
        // console.log(this.generatedPasswordValue);
        // console.log(this.generatedUsernameValue);
        (this.getStudentFormArray().at(idx) as FormGroup).controls['username'].setValue(this.generatedUsernameValue);
        (this.getStudentFormArray().at(idx) as FormGroup).controls['password'].setValue(this.generatedPasswordValue);

        this.studentsOutput.push({
          nis: nis,
          username: this.generatedUsernameValue,
          password: this.generatedPasswordValue,
        });

      });
    }
  }

  private static dynamicPadNumber(i: number, length: number) {
    const n = i + '';
    return n.length >= length ? i : new Array(length - n.length + 1).join('0') + i;
  }

}
