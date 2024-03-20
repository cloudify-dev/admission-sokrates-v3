import {
  Component,
  EventEmitter,
  OnInit,
  ChangeDetectionStrategy,
  Input,
  Output, ChangeDetectorRef,
} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, NavigationEnd, Router, RoutesRecognized} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import * as moment from 'moment';
import {AdmissionService} from '../../../../../../../@core/api/admission.service';
import {code} from '../../../../../../../@core/data/code';
import {LocalStorageService} from '../../../../../../../@core/utils/local-storage.service';
import {AuthService} from '../../../../../../../@core/api/auth.service';

@Component({
  selector: 'skr-sibling-profile-form',
  templateUrl: './sibling-profile-form.component.html',
  styleUrls: ['./sibling-profile-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiblingProfileFormComponent implements OnInit {

  @Input()
  registrationForm: FormGroup = null;

  @Output()
  onNext = new EventEmitter();

  @Output()
  onPrev = new EventEmitter();

  localStorageName = 'client.admission_candidate_profile';
  formFields: any;

  loading = {
    page : false,
    searchStudent : false,
    submit: false,
    getFormFields: false,
  };

  subscription = {
    submit: null,
    me: null,
    getSiblingParameters: null,
  };

  saving = {
    page : false,
  };

  genders = [
    {label: 'Male', value: 'M'},
    {label: 'Female', value: 'F'},
  ];

  siblingForm: FormGroup;
  error = null;
  skipForm = false;

  profile = null;

  totalSibling = 1;

  candidateId = null;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private admissionService: AdmissionService,
    private ref: ChangeDetectorRef,
    private localStorageService: LocalStorageService,
    public authService: AuthService,
  ) { }

  ngOnInit(): void {
    this.localStorageService.getItem(this.localStorageName)
      .subscribe(item => {
        this.candidateId = item;
      });
    this.me();
    this.initSiblingForm();
    this.getMandatoryLists();
  }

  getMandatoryLists() {
    this.loading.getFormFields = true;

    if (this.subscription.getSiblingParameters) {
      this.subscription.getSiblingParameters.unsubscribe();
    }

    this.subscription.getSiblingParameters = this.admissionService.getRegistrationParameters({
      form_type: 'sibling',
      with_pagination: false,
    })
    .subscribe((res) => {
      if (res.status) {
        this.formFields = res.data.reduce((acc, curr) => {
          acc[curr.field_name] = curr.is_mandatory;
          return acc;
      }, {});
      } else {

      }
      this.ref.detectChanges();
      this.loading.getFormFields = false;
    }, (e) => {
      this.toastr.danger(code.error.internal_server_error, code.error.error);
      this.ref.detectChanges();
      this.loading.getFormFields = false;
    });

  }

  me(): void {
    if (this.subscription.me) {
      this.subscription.me.unsubscribe();
    }

    this.subscription.me =
      this
        .authService
        .check()
        .subscribe(res => {
          if (res.status) {
            this.profile = res.data;
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.ref.detectChanges();
        });
  }

  initSiblingForm(): void {
    this.siblingForm = new FormGroup({
      siblings : new FormArray([
        this.onNewSibling(),
      ]),
    });
  }

  onNewSibling(sibling: any = null): FormGroup {
    return new FormGroup({
      'student_id': new FormControl(sibling ? sibling.student_id : null),
      'full_name': new FormControl(sibling ? sibling.full_name : null, Validators.required),
      'gender': new FormControl(sibling ? sibling.gender : null),
      'place_of_birth': new FormControl(sibling ? sibling.place_of_birth : null),
      'date_of_birth': new FormControl(sibling ? sibling.date_of_birth : null),
      'religion_id': new FormControl(sibling ? sibling.religion_id : null),
      'enroll_school_level_id': new FormControl(sibling ? sibling.enroll_school_level_id : null),
      'enroll_school_location_id': new FormControl(sibling ? sibling.enroll_school_location_id : null),
      'nis': new FormControl(sibling ? sibling.nis : null),
    });
  }

  onGetSibling(form: FormGroup): FormArray {
    if (form === this.siblingForm) {
      return (this.siblingForm.controls['siblings']) as FormArray;
    } else if (form === this.registrationForm) {
      return (this.registrationForm.controls['sibling_profile'].get('siblings')) as FormArray;
    }
  }

  onPushSibling(form: FormGroup, sibling: any = null): void {
    this.totalSibling++;
    this.onGetSibling(form).push(
      this.onNewSibling(sibling),
    );
  }

  onPopSibling(form: FormGroup): void {
    if (this.totalSibling > 1) {
      this.totalSibling--;
      this.onGetSibling(form).removeAt(
        this.onGetSibling(form).length - 1,
      );
    }
  }

  onChangeStudent(item, index): void {
    this.onGetSibling(this.siblingForm).at(index).get('student_id').setValue(item ? item.student_id : null);
    this.onGetSibling(this.siblingForm).at(index).get('full_name').setValue(item ? item.student_name : null);
    this.onGetSibling(this.siblingForm).at(index).get('gender').setValue(item ? item.gender : null);
    this.onGetSibling(this.siblingForm).at(index).get('place_of_birth').setValue(item ? item.place_of_birth : null);
    this.onGetSibling(this.siblingForm).at(index).get('date_of_birth').setValue(item ? new Date(item.date_of_birth) : null);
    this.onGetSibling(this.siblingForm).at(index).get('religion_id').setValue(item ? item.religion_id : null);
    this.onGetSibling(this.siblingForm).at(index).get('enroll_school_level_id').setValue(item ? item.enroll_school_level_id : null);
    this.onGetSibling(this.siblingForm).at(index).get('enroll_school_location_id').setValue(item ? item.enroll_school_location_id : null);
    this.onGetSibling(this.siblingForm).at(index).get('nis').setValue(item ? item.nis : null);
  }

  checkSkipForm(checked: boolean) {
    this.skipForm = checked;
    if (this.skipForm) {
      for (let i = 0; this.onGetSibling(this.siblingForm).length; i++) {
        this.onGetSibling(this.siblingForm).removeAt(i);
      }
    } else {
      this.onPushSibling(this.siblingForm);
    }
  }

  onCheckDateChange( index, form,  tag, item): void {
    // if (tag === 'date-of-birth') {
    //   this.onGetSibling(form).at(index).get('date_of_birth').markAsTouched();
    //   this.onGetSibling(form).at(index).get('date_of_birth').setValue(moment(new Date(item)).format('MMM DD, YYYY'));
    // }
  }

  onClickPrev(): void {
    this.onPrev.emit(null);
  }

  onSubmit(): void {
    this.registrationForm.get('sibling_profile').setValue(this.siblingForm.value);

    if (this.subscription.submit) {
      this.subscription.submit.unsubscribe();
    }

    this.subscription.submit =
      this
        .admissionService
        .candidateExternalCreate(this.registrationForm.value)
        .subscribe(res => {
          if (res.status) {
            this.toastr.success('Success Add New External Candidate', 'Success');
            if (this.profile.roles.includes('SUPERADMIN') || this.profile.roles === 'SUPERADMIN') {
              this.router.navigate([`../candidate/information/${res.data.candidates[0].candidate_id}/profile`], {relativeTo: this.route});
            } else {
              this.router.navigate(['../information/profile'], {relativeTo: this.route});
            }
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.submit = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.submit = false;
          this.ref.detectChanges();
        });
  }

}
