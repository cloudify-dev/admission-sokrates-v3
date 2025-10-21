import {
  Component,
  EventEmitter,
  OnInit,
  ChangeDetectionStrategy,
  Output,
  ViewChild,
  ChangeDetectorRef, Input,
} from '@angular/core';
import { NbStepperComponent, NbToastrService } from '@nebular/theme';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import Swal from 'sweetalert2';
import { TranslateService } from '@ngx-translate/core';
import { filter } from 'rxjs/operators';


@Component({
  selector: 'skr-parent-profile-form-v2',
  templateUrl: './parent-profile-form-v2.component.html',
  styleUrls: ['./parent-profile-form-v2.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ParentProfileFormV2Component implements OnInit {

  @ViewChild('parentProfileStepper') stepper: NbStepperComponent;

  @Input()
  primaryContact: any = null;

  @Input()
  parentCandidateProfile: any = null;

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
  ) { }

  ngOnInit(): void {
    this.initTotalChildrenForm();
    this.initParentProfileForm();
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
        parent_id: new FormControl(null),
        user_uuid: new FormControl(null),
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
        parent_id: new FormControl(null),
        user_uuid: new FormControl(null),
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
        parent_id: new FormControl(null),
        user_uuid: new FormControl(null),
        nationality_name: new FormControl(null),
        village_name: new FormControl(null),
        subdistrict_name: new FormControl(null),
      }),
    });
  }

  initTotalChildrenForm(): void {
    this.totalChildrenForm = new FormGroup({
      total_children: new FormControl(null, {
        validators: [
          Validators.required,
        ],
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
      this.parentProfileForm.get('father').patchValue(data);
    } else if (step === 'mother') {
      this.parentProfileForm.get('mother').patchValue(data);
    } else if (step === 'guardian') {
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
    this.translate.get('other.menu_admission.candidate.add.external.parent_profile').subscribe(text => {
      Swal.fire({
        title: text.total_children,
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
          max: '5',
          step: '1',
        },
        inputValidator: (value) => {
          if (!value) {
            return text.fill_validation;
          } else if (+value < 1) {
            return text.min_1_validation;
          } else if (+value > 5) {
            return text.max_5_validation;
          }
        },
      }).then(btn => {
        if (btn.isConfirmed) {
          this.totalChildrenForm.controls['total_children'].setValue(+btn.value);
          this.onTotalChildren.emit(this.totalChildrenForm.value);
          this.onNext.emit(this.parentProfileForm.value);
        }
        this.ref.detectChanges();
      });
    });
  }
}
