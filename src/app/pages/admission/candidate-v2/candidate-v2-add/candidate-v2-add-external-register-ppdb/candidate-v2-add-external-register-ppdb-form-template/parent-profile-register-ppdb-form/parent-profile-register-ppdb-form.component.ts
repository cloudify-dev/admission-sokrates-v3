import {
  Component,
  EventEmitter,
  OnInit,
  OnChanges,
  ChangeDetectionStrategy,
  Output,
  ViewChild,
  ChangeDetectorRef,
  Input,
} from '@angular/core';
import { NbStepperComponent, NbToastrService } from '@nebular/theme';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import Swal from 'sweetalert2';
import { TranslateService } from '@ngx-translate/core';
import { filter, take } from 'rxjs/operators';

@Component({
  selector: 'skr-parent-profile-register-ppdb-form',
  templateUrl: './parent-profile-register-ppdb-form.component.html',
  styleUrls: ['./parent-profile-register-ppdb-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ParentProfileRegisterPpdbFormComponent implements OnInit, OnChanges {
  @ViewChild('parentProfileStepper') stepper: NbStepperComponent;

  @Input()
  primaryContact: any = null;

  @Input()
  candidateProfile: any = null;

  @Input()
  formSetting: any =  [];

  @Input()
  isAddCandidateMode = false;

  @Input()
  maxNewChildren = 1;

  @Input()
  existingSiblingsCount = 0;

  @Output()
  onNext = new EventEmitter();

  @Output()
  onTotalChildren = new EventEmitter();

  @Output()
  parentProfile = new EventEmitter();

  @Output()
  primaryData = new EventEmitter();

  error = null;
  cache: Array<boolean>;

  linearMode = true;

  parentProfileForm: FormGroup;
  totalChildrenForm: FormGroup;
  isSaveParent: Boolean = false;

  constructor(
    private ref: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private fb: FormBuilder,
    private translate: TranslateService,
  ) {}

  ngOnInit(): void {
    this.initTotalChildrenForm();
    this.initParentProfileForm();

    // Add custom questions after form initialization
    // this.addCustomQuestionsToForm();
    // setTimeout(() => {
    // }, 100); // Increased timeout to ensure form is ready
  }

  ngOnChanges(): void {
    // Add custom questions when formSetting changes
    // if (this.formSetting && this.formSetting.length > 0) {
    //   setTimeout(() => {
        // this.addCustomQuestionsToForm();
    //   }, 0);
    // }
  }

  initParentProfileForm(): void {
    this.parentProfileForm = this.fb.group({
      father: this.fb.group({
        parent_name: new FormControl(null),
        cellular_number: new FormControl(null),
        address: new FormControl(null),
        religion_id: new FormControl(null),
        place_of_birth: new FormControl(null),
        date_of_birth: new FormControl(null),
        nationality_id: new FormControl(null),
        identification_number: new FormControl(null),
        passport_number: new FormControl(null),
        passport_expiry_date: new FormControl(null),
        kitas_number: new FormControl(null),
        kitas_expiry_date: new FormControl(null),
        education: new FormControl(null),
        phone_number: new FormControl(null),
        neighbourhood_number: new FormControl(null),
        hamlet_number: new FormControl(null),
        province_id: new FormControl(null),
        regency_id: new FormControl(null),
        subdistrict_id: new FormControl(null),
        village_id: new FormControl(null),
        urban_village: new FormControl(null),
        sub_district: new FormControl(null),
        postal_code: new FormControl(null),
        employment_company: new FormControl(null),
        job_title: new FormControl(null),
        salary_range: new FormControl(null),
        gender: new FormControl('M'),
        parent_type: new FormControl('Father'),
        nationality_name: new FormControl(null),
        village_name: new FormControl(null),
        subdistrict_name: new FormControl(null),
      }),
      mother: this.fb.group({
        parent_name: new FormControl(null),
        cellular_number: new FormControl(null),
        address: new FormControl(null),
        religion_id: new FormControl(null),
        place_of_birth: new FormControl(null),
        date_of_birth: new FormControl(null),
        nationality_id: new FormControl(null),
        identification_number: new FormControl(null),
        passport_number: new FormControl(null),
        passport_expiry_date: new FormControl(null),
        kitas_number: new FormControl(null),
        kitas_expiry_date: new FormControl(null),
        education: new FormControl(null),
        phone_number: new FormControl(null),
        neighbourhood_number: new FormControl(null),
        hamlet_number: new FormControl(null),
        province_id: new FormControl(null),
        regency_id: new FormControl(null),
        subdistrict_id: new FormControl(null),
        village_id: new FormControl(null),
        urban_village: new FormControl(null),
        sub_district: new FormControl(null),
        postal_code: new FormControl(null),
        employment_company: new FormControl(null),
        job_title: new FormControl(null),
        salary_range: new FormControl(null),
        gender: new FormControl('F'),
        parent_type: new FormControl('Mother'),
        nationality_name: new FormControl(null),
        village_name: new FormControl(null),
        subdistrict_name: new FormControl(null),
      }),
      guardian: this.fb.group({
        parent_name: new FormControl(null),
        cellular_number: new FormControl(null),
        address: new FormControl(null),
        religion_id: new FormControl(null),
        place_of_birth: new FormControl(null),
        date_of_birth: new FormControl(null),
        nationality_id: new FormControl(null),
        identification_number: new FormControl(null),
        passport_number: new FormControl(null),
        passport_expiry_date: new FormControl(null),
        kitas_number: new FormControl(null),
        kitas_expiry_date: new FormControl(null),
        education: new FormControl(null),
        phone_number: new FormControl(null),
        neighbourhood_number: new FormControl(null),
        hamlet_number: new FormControl(null),
        province_id: new FormControl(null),
        regency_id: new FormControl(null),
        subdistrict_id: new FormControl(null),
        village_id: new FormControl(null),
        urban_village: new FormControl(null),
        sub_district: new FormControl(null),
        postal_code: new FormControl(null),
        employment_company: new FormControl(null),
        job_title: new FormControl(null),
        salary_range: new FormControl(null),
        gender: new FormControl(null),
        parent_type: new FormControl('Guardian'),
        nationality_name: new FormControl(null),
        village_name: new FormControl(null),
        subdistrict_name: new FormControl(null),
      }),
    });
  }

  initTotalChildrenForm(): void {
    this.totalChildrenForm = new FormGroup({
      total_children: new FormControl(null, {
        validators: [Validators.required],
      }),
    });
  }

  private scrollToTop(): void {
    const element = document.getElementById('parentFormContainer');
    setTimeout(function () {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 10);
  }

  onClickNext(data, step: any = null) {
    const primary = this.primaryContact.toLowerCase();
    if (step === primary) {
      this.primaryData.emit(data);
    }
    if (step === 'father') {

      // Ensure custom questions exist in the form before patching
      this.ensureCustomQuestionsExist('father', data);

      this.parentProfileForm.get('father').patchValue(data);
    } else if (step === 'mother') {

      // Ensure custom questions exist in the form before patching
      this.ensureCustomQuestionsExist('mother', data);

      this.parentProfileForm.get('mother').patchValue(data);
    } else if (step === 'guardian') {

      // Ensure custom questions exist in the form before patching
      this.ensureCustomQuestionsExist('guardian', data);

      this.parentProfileForm.get('guardian').patchValue(data);
      this.isSaveParent = true;
      this.onClickStudentProfile();
    }


    this.scrollToTop();
    this.stepper.next();
  }

  onClickPrev(step: any = null) {
    if (step === 'father') {
    } else if (step === 'mother') {
    } else if (step === 'guardian') {
    }

    this.scrollToTop();
    this.stepper.previous();
  }

  onClickStudentProfile(): void {
    // console.log('onClickStudentProfile called');
    // console.log('parentProfileForm final value:', this.parentProfileForm.value);
    // console.log('Father form final value:', this.parentProfileForm.get('father').value);
    // console.log('Mother form final value:', this.parentProfileForm.get('mother').value);
    // console.log('Guardian form final value:', this.parentProfileForm.get('guardian').value);

    // // Check if custom questions exist in the form
    // const fatherControls = Object.keys(this.parentProfileForm.get('father').value);
    // const motherControls = Object.keys(this.parentProfileForm.get('mother').value);
    // const guardianControls = Object.keys(this.parentProfileForm.get('guardian').value);

    // console.log('Father form controls:', fatherControls);
    // console.log('Mother form controls:', motherControls);
    // console.log('Guardian form controls:', guardianControls);

    // // Check for custom questions
    // const customQuestionsInFather = fatherControls.filter(control => control.startsWith('question_'));
    // const customQuestionsInMother = motherControls.filter(control => control.startsWith('question_'));
    // const customQuestionsInGuardian = guardianControls.filter(control => control.startsWith('question_'));

    // console.log('Custom questions in father:', customQuestionsInFather);
    // console.log('Custom questions in mother:', customQuestionsInMother);
    // console.log('Custom questions in guardian:', customQuestionsInGuardian);

    if (!this.isAddCandidateMode) {
      this.totalChildrenForm.controls['total_children'].setValue(1);
      this.onTotalChildren.emit(this.totalChildrenForm.value);
      this.onNext.emit(this.parentProfileForm.value);
      this.ref.detectChanges();
      return;
    }

    this.translate.get('other.menu_admission.candidate.add.external.parent_profile').subscribe((text) => {
      const infoMessage = (text.existing_candidates_info || '')
        .replace('{count}', String(this.existingSiblingsCount))
        .replace('{max}', String(this.maxNewChildren));

      Swal.fire({
        title: text.total_children,
        html: `<p style="color: #6c757d; font-size: 14px; margin-bottom: 8px;">${infoMessage}</p>`,
        input: 'number',
        allowEscapeKey: false,
        allowOutsideClick: false,
        allowEnterKey: false,
        confirmButtonColor: '#3085d6',
        confirmButtonText: 'OK',
        inputLabel: 'Input ' + text.total_children,
        inputValue: 1,
        inputAttributes: {
          min: '1',
          max: String(this.maxNewChildren),
          step: '1',
        },
        inputValidator: (value) => {
          if (!value) {
            return text.fill_validation;
          } else if (+value < 1) {
            return text.min_1_validation;
          } else if (+value > this.maxNewChildren) {
            return text.max_5_validation;
          }
        },
      }).then((btn) => {
        if (btn.isConfirmed) {
          this.totalChildrenForm.controls['total_children'].setValue(+btn.value);
          this.onTotalChildren.emit(this.totalChildrenForm.value);
          this.onNext.emit(this.parentProfileForm.value);
        }
        this.ref.detectChanges();
      });
    });
  }

  private ensureCustomQuestionsExist(parentType: string, data: any): void {
    // Find custom questions in the data
    const customQuestionKeys = Object.keys(data).filter(key => key.startsWith('question_'));

    // Add missing custom questions to the form
    for (const key of customQuestionKeys) {
      if (!this.parentProfileForm.get(parentType).get(key)) {
        (this.parentProfileForm.get(parentType) as FormGroup).addControl(key, new FormControl(''));
      }
    }
  }

  private addCustomQuestionsToForm(): void {
    // console.log('addCustomQuestionsToForm called');
    // console.log('formSetting:', this.formSetting);
    // console.log('parentProfileForm:', this.parentProfileForm);

    if (this.formSetting && this.formSetting.length > 20 && this.parentProfileForm) {
      const customQuestions = this.formSetting.slice(20, this.formSetting.length);
      // console.log('customQuestions:', customQuestions);

      // Add custom questions to father form
      for (const q of customQuestions) {
        const controlName = `question_${q.custom_question_registration_id}`;
        if (!this.parentProfileForm.get('father').get(controlName)) {
          (this.parentProfileForm.get('father') as FormGroup).addControl(controlName, new FormControl(''));
          // console.log('Added custom question to father form:', controlName);
        }
      }

      // Add custom questions to mother form
      for (const q of customQuestions) {
        const controlName = `question_${q.custom_question_registration_id}`;
        if (!this.parentProfileForm.get('mother').get(controlName)) {
          (this.parentProfileForm.get('mother') as FormGroup).addControl(controlName, new FormControl(''));
          // console.log('Added custom question to mother form:', controlName);
        }
      }

      // Add custom questions to guardian form
      for (const q of customQuestions) {
        const controlName = `question_${q.custom_question_registration_id}`;
        if (!this.parentProfileForm.get('guardian').get(controlName)) {
          (this.parentProfileForm.get('guardian') as FormGroup).addControl(controlName, new FormControl(''));
          // console.log('Added custom question to guardian form:', controlName);
        }
      }

      // Log the final form structure
      // console.log('Father form controls:', Object.keys(this.parentProfileForm.get('father').value));
      // console.log('Mother form controls:', Object.keys(this.parentProfileForm.get('mother').value));
      // console.log('Guardian form controls:', Object.keys(this.parentProfileForm.get('guardian').value));

      // Force change detection
      this.ref.detectChanges();

      // Verify that custom questions were added
      const fatherControls = Object.keys(this.parentProfileForm.get('father').value);
      const motherControls = Object.keys(this.parentProfileForm.get('mother').value);
      const guardianControls = Object.keys(this.parentProfileForm.get('guardian').value);

      const customQuestionsInFather = fatherControls.filter(control => control.startsWith('question_'));
      const customQuestionsInMother = motherControls.filter(control => control.startsWith('question_'));
      const customQuestionsInGuardian = guardianControls.filter(control => control.startsWith('question_'));

      // console.log('Custom questions in father after adding:', customQuestionsInFather);
      // console.log('Custom questions in mother after adding:', customQuestionsInMother);
      // console.log('Custom questions in guardian after adding:', customQuestionsInGuardian);
    } else {
      // console.log('Conditions not met:');
      // console.log('- formSetting exists:', !!this.formSetting);
      // console.log('- formSetting length > 20:', this.formSetting ? this.formSetting.length > 20 : false);
      // console.log('- parentProfileForm exists:', !!this.parentProfileForm);

      // Try again after a delay if conditions are not met
      // if (!this.formSetting || this.formSetting.length <= 20) {
      //   console.log('Retrying addCustomQuestionsToForm in 500ms...');
      //   setTimeout(() => {
      //     this.addCustomQuestionsToForm();
      //   }, 500);
      // }
    }
  }
}
