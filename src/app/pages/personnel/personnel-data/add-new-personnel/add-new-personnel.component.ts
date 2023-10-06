import {
  ChangeDetectorRef,
  Component,
  OnChanges,
  OnInit,
  SimpleChanges,
  ViewChild,
  ChangeDetectionStrategy,
} from '@angular/core';
import {FormArray, FormBuilder, FormControl, FormGroup} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import {NbDialogService, NbStepperComponent, NbToastRef, NbToastrService} from '@nebular/theme';
import { PersonnelService } from '../../../../@core/api/personnel.service';
import { FileService } from '../../../../@core/utils/file.service';
import { S3Model } from '../../../../@core/data/s3';
import { code } from '../../../../@core/data/code';
import * as moment from 'moment';
import {
  GenerateDataDialogComponent,
} from '../../../../@core/components/generate-data-dialog/generate-data-dialog.component';

@Component({
  selector: 'skr-add-new-personnel',
  templateUrl: './add-new-personnel.component.html',
  styleUrls: ['./add-new-personnel.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AddNewPersonnelComponent implements OnInit, OnChanges {

  @ViewChild('stepper') stepper: NbStepperComponent;
  error: null;
  cache: Array<boolean>;
  search: FormControl = new FormControl(null);
  isLoading = true;
  linearMode = true;
  personnelImageFile = null;
  s3url: any = null;

  personnelAddForm: FormGroup;
  educationAddForm: FormGroup;
  workingExperienceAddForm: FormGroup;
  skillAddForm: FormGroup;
  achievementAddForm: FormGroup;

  constructor(
    private ref: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private personnelService: PersonnelService,
    private fb: FormBuilder,
    private fileService: FileService,
    private dialogService: NbDialogService,
  ) {
    this.isLoading = true;
  }
  ngOnChanges(changes: SimpleChanges): void {
    throw new Error('Method not implemented.');
  }

  ngOnInit(): void {
  }

  onClickNext(data, step) {
    this.stepper.next();
  }

  onClickPrev() {
    this.stepper.previous();
  }

  onSavePersonnelImage($event) {
    this.personnelImageFile = $event;
  }

  checkQuery() {

  }

  onGenerateData() {
    if (!this.personnelAddForm || this.personnelAddForm.invalid) {
      return;
    }

    const generatedData = {
      personnel_data: this.personnelAddForm.value,
    };

    this.dialogService
      .open(GenerateDataDialogComponent, {
        context: {
          personnels: [generatedData.personnel_data],
        },
      })
      .onClose
      .subscribe(res => {
        if (!res) {
          return;
        }

        // username dan password jangan dikirim lewat FE ini, tapi generate ulang dari BE. Hasilnya bakal tetap sama

        this.onSubmitData();
      });
  }

  async onSubmitData() {
    this.isLoading = true;
    let toast: NbToastRef | null = null;

    const date1 = new Date(this.personnelAddForm.controls['join_date_to_school'].value).setHours(23, 59, 59, 0);
    this.personnelAddForm.get('join_date_to_school').setValue(moment(new Date(date1))['_i']);

    const date2 = new Date(this.personnelAddForm.controls['date_of_birth'].value).setHours(23, 59, 59, 0);
    this.personnelAddForm.get('date_of_birth').setValue(moment(new Date(date2))['_i']);

    const date3 = new Date(this.personnelAddForm.controls['passport_expired_date'].value).setHours(23, 59, 59, 0);
    this.personnelAddForm.get('passport_expired_date').setValue(moment(new Date(date3))['_i']);

    const date4 = new Date(this.personnelAddForm.controls['kitas_expired_date'].value).setHours(23, 59, 59, 0);
    this.personnelAddForm.get('kitas_expired_date').setValue(moment(new Date(date4))['_i']);

    if (this.educationAddForm != null && this.educationAddForm.get('education').value.length > 0) {
      for (let n = 0; n < this.educationAddForm.get('education').value.length; n++) {
        const date5 = new Date(((this.educationAddForm.get('education') as FormArray).at(n) as FormGroup).get('enrolled_from').value).setHours(23, 59, 59, 0);
        ((this.educationAddForm.get('education') as FormArray).at(n) as FormGroup).get('enrolled_from').setValue(moment(new Date(date5))['_i']);
        const date6 = new Date(((this.educationAddForm.get('education') as FormArray).at(n) as FormGroup).get('enrolled_to').value).setHours(23, 59, 59, 0);
        ((this.educationAddForm.get('education') as FormArray).at(n) as FormGroup).get('enrolled_to').setValue(moment(new Date(date6))['_i']);
      }
    }

    if (this.workingExperienceAddForm != null && this.workingExperienceAddForm.get('working_experience').value.length > 0) {
      for (let n = 0; n < this.workingExperienceAddForm.get('working_experience').value.length; n++) {
        const date5 = new Date(((this.workingExperienceAddForm.get('working_experience') as FormArray).at(n) as FormGroup).get('working_period_from').value).setHours(23, 59, 59, 0);
        ((this.workingExperienceAddForm.get('working_experience') as FormArray).at(n) as FormGroup).get('working_period_from').setValue(moment(new Date(date5))['_i']);
        const date6 = new Date(((this.workingExperienceAddForm.get('working_experience') as FormArray).at(n) as FormGroup).get('working_period_to').value).setHours(23, 59, 59, 0);
        ((this.workingExperienceAddForm.get('working_experience') as FormArray).at(n) as FormGroup).get('working_period_to').setValue(moment(new Date(date6))['_i']);
      }
    }

    if (this.skillAddForm != null && this.skillAddForm.get('skill').value.length > 0) {
      for (let n = 0; n < this.skillAddForm.get('skill').value.length; n++) {
        const date5 = new Date(((this.skillAddForm.get('skill') as FormArray).at(n) as FormGroup).get('learning_period_from').value).setHours(23, 59, 59, 0);
        ((this.skillAddForm.get('skill') as FormArray).at(n) as FormGroup).get('learning_period_from').setValue(moment(new Date(date5))['_i']);
        const date6 = new Date(((this.skillAddForm.get('skill') as FormArray).at(n) as FormGroup).get('learning_period_to').value).setHours(23, 59, 59, 0);
        ((this.skillAddForm.get('skill') as FormArray).at(n) as FormGroup).get('learning_period_to').setValue(moment(new Date(date6))['_i']);
      }
    }



    if (this.personnelImageFile) {
      toast = this.toastr.info(code.info.running_in_background, 'Uploading Personnel Photo', {
        destroyByClick: false,
        duration: 0,
        icon: 'square',
        toastClass: 'bg-none',
        hasIcon: true,
      });

      if (toast) {
        await this.personnelImageUpload(toast);
      }
    }

    const data = {
      personnel_data: this.personnelAddForm.value,
      personnel_educations: this.educationAddForm?.value || [],
      personnel_experiences: this.workingExperienceAddForm?.value || [],
      personnel_skills: this.skillAddForm?.value || [],
      personnel_achievements: this.achievementAddForm?.value || [],
    };

    this.personnelService.addPersonnel(data)
      .subscribe(
        (response: any) => {
          if (response.status) {
            this.isLoading = false;
            this.toastr.success('staff data successfully added', 'Saved');
            this.onCancel();
          } else {
            if (toast) {
              toast.close();
            }
            this.toastr.danger(response.message, 'Error');
            this.isLoading = false;
          }
        }, err => {
          this.toastr.danger(`Internal Server ${err} `, 'Error');
          this.isLoading = false;
        });
  }

  onCancel() {
    this.router.navigate(['../'], { relativeTo: this.route });
  }

  // onChangePersonnelForm($event) {
  //   this.personnelAddForm = $event;
  // }

  async personnelImageUpload(toast: NbToastRef) {
    this.s3url = await this.fileService.uploadFileS3(this.personnelImageFile, 'teacher/profile');
    if (this.s3url) {
      this.personnelAddForm.get('path').setValue(this.s3url);
      this.toastr.success(code.success.file_upload_succeed, 'Personnel Image', {
        destroyByClick: true,
        duration: 2000,
        icon: 'checkmark-circle-outline',
      });
      toast.close();
      this.ref.detectChanges();
    } else {
      this.toastr.danger(code.error.file_upload_error, 'Personnel Image', {
        destroyByClick: true,
        duration: 2000,
        icon: 'close-circle-outline',
      });
      toast.close();
      this.ref.detectChanges();
    }
  }
}
