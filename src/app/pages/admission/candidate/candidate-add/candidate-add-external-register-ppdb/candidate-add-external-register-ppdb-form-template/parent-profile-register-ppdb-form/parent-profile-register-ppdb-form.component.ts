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
import { filter, take } from 'rxjs/operators';


@Component({
  selector: 'skr-parent-profile-register-ppdb-form',
  templateUrl: './parent-profile-register-ppdb-form.component.html',
  styleUrls: ['./parent-profile-register-ppdb-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ParentProfileRegisterPpdbFormComponent implements OnInit {

  @ViewChild('parentProfileStepper') stepper: NbStepperComponent;

  @Input()
  primaryContact: any = null;

  @Input()
  candidateProfile: any = null;

  @Output()
  onNext = new EventEmitter();

  @Output()
  onTotalChildren = new EventEmitter();

  @Output()
  parentProfile = new EventEmitter();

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

  async ngOnInit(): Promise<void> {
    this.initTotalChildrenForm();
    await this.initParentProfileForm();
  }

  async initParentProfileForm(): Promise<void> {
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
        urban_village: new FormControl(null),
        sub_district: new FormControl(null),
        postal_code: new FormControl(null),
        employment_company: new FormControl(null),
        job_title: new FormControl(null),
        salary_range: new FormControl(null),
        gender: new FormControl('M'),
        parent_type: new FormControl('Father'),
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
        urban_village: new FormControl(null),
        sub_district: new FormControl(null),
        postal_code: new FormControl(null),
        employment_company: new FormControl(null),
        job_title: new FormControl(null),
        salary_range: new FormControl(null),
        gender: new FormControl('F'),
        parent_type: new FormControl('Mother'),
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
        urban_village: new FormControl(null),
        sub_district: new FormControl(null),
        postal_code: new FormControl(null),
        employment_company: new FormControl(null),
        job_title: new FormControl(null),
        salary_range: new FormControl(null),
        gender: new FormControl(null),
        parent_type: new FormControl('Guardian'),
      }),
    });

    // Wait for the parentProfileForm initialization to complete
    await this.parentProfileFormInitializationComplete();

    // kalau data father ngga null, patch datanya
    if (this.candidateProfile.parents.father !== null) {
      this.patchFatherDataValue();
    }

    if (this.candidateProfile.parents.mother !== null) {
      // kalau data mother ngga null, patch datanya
      this.patchMotherDataValue();
    }

    if (this.candidateProfile.parents.guardian !== null) {
      this.patchGuardianDataValue();
    }
  }

  private parentProfileFormInitializationComplete(): Promise<void> {
    return new Promise<void>((resolve) => {
      this.parentProfileForm.statusChanges.pipe(
        filter(status => status === 'VALID'),
        take(1),
      ).subscribe(() => {
        resolve();
      });
    });
  }

  patchFatherDataValue() {
    this.parentProfileForm.get('father').patchValue(this.candidateProfile.parents.father);
  }

  patchMotherDataValue() {
    this.parentProfileForm.get('mother').patchValue(this.candidateProfile.parents.father);
  }

  patchGuardianDataValue() {
    this.parentProfileForm.get('guardian').patchValue(this.candidateProfile.parents.guardian);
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
    this.totalChildrenForm.controls['total_children'].setValue(1);
    this.onTotalChildren.emit(this.totalChildrenForm.value);
    this.onNext.emit(this.parentProfileForm.value);
    this.ref.detectChanges();
  }
}
