import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbDialogService, NbStepperComponent, NbToastRef, NbToastrService} from '@nebular/theme';
import {GenerateNisDialogComponent} from '../../../../@core/components/generate-nis-dialog/generate-nis-dialog.component';
import {code} from '../../../../@core/data/code';
import {StudentDataService} from '../../../../@core/api/student-data.service';
import {S3Model} from '../../../../@core/data/s3';
import {FileService} from '../../../../@core/utils/file.service';

@Component({
  selector: 'skr-student-add',
  templateUrl: './student-add.component.html',
  styleUrls: ['./student-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentAddComponent implements OnInit {

  @ViewChild('stepper') stepper: NbStepperComponent;

  academic_year: any;
  period_id: any;

  error: null;

  isLoading = false;

  linearMode = true;
  studentImageFile = null;
  s3url: any = null;

  studentAddForm: FormGroup;
  siblingAddForm: FormGroup;
  parentAddForm: FormGroup;
  schoolHistoryAddForm: FormGroup;
  achievementAddForm: FormGroup;
  medicalRecordAddForm: FormGroup;

  schoolLevelId = null;
  schoolLocationId = null;
  yearLevelId = null;

  constructor(
    private ref: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private fb: FormBuilder,
    private dialogService: NbDialogService,
    private studentDataService: StudentDataService,
    private fileService: FileService,
  ) {
  }

  ngOnInit(): void {
  }

  onClickNext(data, step) {
    if (step === 'student_profile') {
      this.schoolLevelId = this.studentAddForm.value.enroll_school_level_id;
      this.schoolLocationId = this.studentAddForm.value.enroll_school_location_id;
      this.yearLevelId = this.studentAddForm.value.enroll_year_level_id;
    }
    this.stepper.next();
  }

  onClickPrev() {
    this.stepper.previous();
  }

  onSaveStudentImage($event) {
    this.studentImageFile = $event;
  }

  async onGenerateNis() {
    if (
      !this.studentAddForm || this.studentAddForm.invalid
      || (this.siblingAddForm && this.siblingAddForm.invalid)
      || (this.parentAddForm && this.parentAddForm.invalid)
      || (this.schoolHistoryAddForm && this.schoolHistoryAddForm.invalid)
      || (this.achievementAddForm && this.achievementAddForm.invalid)
      || (this.medicalRecordAddForm && this.medicalRecordAddForm.invalid)
    ) {
      return;
    }

    const data = {
      student_data: this.studentAddForm.value,
      student_siblings: this.siblingAddForm?.value?.siblings || [],
      student_parent: this.parentAddForm?.value || null,
      student_school_histories: this.schoolHistoryAddForm?.value?.histories || [],
      student_achievements: this.achievementAddForm?.value?.achievements || [],
      student_medical_record: this.medicalRecordAddForm?.value || null,
    };

    this.dialogService
      .open(GenerateNisDialogComponent, {
        context: {
          students: [data.student_data],
          show_nis: true,
        },
      })
      .onClose
      .subscribe(res => {
        if (!res) {
          return;
        }

        data.student_data.nis = res[0].nis;

        this.onSubmit(data);
      });
  }

  onCancel() {
    this.router.navigate(['../'], {relativeTo: this.route});
  }

  async onSubmit(data: any) {

    let toast: NbToastRef | null = null;
    if (this.studentImageFile) {
      toast = this.toastr.info(code.info.running_in_background, 'Uploading Student Photo', {
        destroyByClick: false,
        duration: 0,
        icon: 'square',
        toastClass: 'bg-none',
        hasIcon: true,
      });
    }

    if (toast) {
      await this.studentImageUpload(toast, data);
    }

    this.studentDataService.addStudent(data)
      .subscribe(
        (response: any) => {
          if (response.status) {
            this.isLoading = false;
            this.toastr.success('Student data successfully added', 'Saved');
            this.onCancel();
          } else {
            if (toast) {
              toast.close();
            }
            this.toastr.danger(response.message, 'Error');
          }
        }, err => {
          if (toast) {
            toast.close();
          }
          this.toastr.danger('Internal Server Error', 'Error');
        });
  }

  async studentImageUpload(toast: NbToastRef, data: any) {

    this.s3url = await this.fileService.uploadFileS3(this.studentImageFile, 'student/profile');
      if (this.s3url) {
        data.student_data.path = this.s3url;
        this.toastr.success(code.success.file_upload_succeed, 'Student Image', {
          destroyByClick: true,
          duration: 2000,
          icon: 'checkmark-circle-outline',
        });
        toast.close();
        this.ref.detectChanges();
      } else {
        this.toastr.danger(code.error.file_upload_error, 'Student Image', {
          destroyByClick: true,
          duration: 2000,
          icon: 'close-circle-outline',
        });
        toast.close();
        this.ref.detectChanges();
      }
  }
}
