import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import { code } from '../../../../../../@core/data/code';
import {AdmissionService} from '../../../../../../@core/api/admission.service';

@Component({
  selector: 'skr-information-profile-siblings-edit',
  templateUrl: './information-profile-siblings-edit.component.html',
  styleUrls: ['./information-profile-siblings-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InformationV2RegisterPpdbProfileSiblingsEditComponent implements OnInit {

  loading = {
    profile: false,
    save: false,
  };

  subscription = {
    profile: null,
    save: null,
  };

  error = null;
  candidate_id = null;

  candidateId = null;
  siblingForm: FormGroup;

  genders = ['Male', 'Female'];
  removedSiblings = [];

  siblings = [];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
  ) { }

  ngOnInit(): void {
    this.initSiblingForm();
    this.getParams();
  }

  getParams(): void {
    this.route.params.subscribe(params => {
      const candidateId = +params.candidate_id;
      candidateId ? this.getCandidateDetailById(candidateId) : this.getCandidateDetailByUuid();
    });
  }

  getCandidateDetailById(candidateId: number): void {
    if (this.subscription.profile) {
      this.subscription.profile.unsubscribe();
    }

    this.loading.profile = true;
    this.subscription.profile =
      this
        .admissionService
        .candidateDetail(candidateId)
        .subscribe(res => {
          if (res.status) {
            this.candidate_id = res.data.candidate.candidate_id;
            this.siblings = res.data.siblings;
            this.patchValue();
          } else {
            this.error = res.message;
            this.toastr.danger(this.error, code.error.error);
          }
          this.loading.profile = false;
          this.ref.detectChanges();
        }, err => {
          this.error = code.error.internal_server_error;
          this.toastr.danger(this.error, code.error.error);
          this.loading.profile = false;
          this.ref.detectChanges();
        });
  }

  getCandidateDetailByUuid(): void {
    if (this.subscription.profile) {
      this.subscription.profile.unsubscribe();
    }

    this.loading.profile = true;
    this.subscription.profile =
      this
        .admissionService
        .candidateMe()
        .subscribe(res => {
          if (res.status) {
            this.candidate_id = res.data.candidate.candidate_id;
            this.siblings = res.data.siblings;
            this.patchValue();
          } else {
            this.error = res.message;
            this.toastr.danger(this.error, code.error.error);
          }
          this.loading.profile = false;
          this.ref.detectChanges();
        }, err => {
          this.error = code.error.internal_server_error;
          this.toastr.danger(this.error, code.error.error);
          this.loading.profile = false;
          this.ref.detectChanges();
        });
  }

  initSiblingForm(): void {
    this.siblingForm = new FormGroup({
      siblings : new FormArray([]),
    });
  }

  patchValue(): void {
    if (this.siblings !== null || this.siblings.length !== 0) {
      this.siblings.forEach(sibling => {
        this.onPushSibling(sibling);
      });
    }
  }

  onNewSibling(sibling: any = null): FormGroup {
    return new FormGroup({
      'candidate_id': new FormControl(this.candidate_id),
      'sibling_id': new FormControl(sibling ? sibling.sibling_id : null),
      'sibling_name': new FormControl(sibling ? sibling.sibling_name : null, Validators.required),
      'year_level_id': new FormControl(sibling ? sibling.year_level_id : null),
      'gender': new FormControl(sibling ? sibling.gender : null),
      'religion_id': new FormControl( sibling ? sibling.religion_id : null),
      'place_of_birth': new FormControl(sibling ? sibling.place_of_birth : null),
      'date_of_birth': new FormControl(sibling ? new Date(sibling.date_of_birth) : null),
      'sibling_same_school': new FormControl(sibling ? sibling.sibling_same_school : false),
      'sibling_same_enrolling': new FormControl(sibling ? sibling.sibling_same_enrolling : false),
    });
  }

  onGetSibling(): FormArray {
    return (this.siblingForm.controls['siblings']) as FormArray;
  }

  onPushSibling(sibling: any = null): void {
    this.onGetSibling().push(this.onNewSibling(sibling));
  }

  onPopSibling(): void {
    this.removedSiblings.push(this.onGetSibling().at(this.onGetSibling().length - 1).value);
    this.onGetSibling().removeAt(this.onGetSibling().length - 1);
  }

  checkStudyingSchool(index: number, checked: boolean) {
    this.onGetSibling().at(index).get('sibling_same_school').setValue(checked);
  }

  checkSameSchoolYear(index: number, checked: boolean) {
    this.onGetSibling().at(index).get('sibling_same_enrolling').setValue(checked);
  }

  onCancel(): void {
    this.router.navigate(['../../profile'], {relativeTo: this.route});
  }

  onSubmit(): void {
    if (this.subscription.save) {
      this.subscription.save.unsubscribe();
    }

    this.loading.save = true;
    this.subscription.save =
      this
        .admissionService
        .candidateSiblingUpdate(this.candidate_id, {
          siblings: this.siblingForm.value.siblings,
          removed_siblings: this.removedSiblings.filter(i => i.sibling_id !== null),
        })
        .subscribe(res => {
          if (res.status) {
            this.toastr.success(code.success.data_updated, code.success.success);
            this.onCancel();
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.save = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.save = false;
          this.ref.detectChanges();
        });
  }

  onChangeYearLevel(item, index): void {
    this.onGetSibling().at(index).get('year_level_id').setValue(item ? +item.year_level_id : null);
  }
  onChangeReligion(item, index): void {
    this.onGetSibling().at(index).get('religion_id').setValue(item ? +item.religion_id : null);
  }
}
