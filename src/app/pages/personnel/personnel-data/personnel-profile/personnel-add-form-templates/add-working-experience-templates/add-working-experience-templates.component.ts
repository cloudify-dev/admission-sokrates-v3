import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, FormGroupDirective, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbDialogService, NbToastrService } from '@nebular/theme';
import { PersonnelService } from '../../../../../../@core/api/personnel.service';
import { AuthService } from '../../../../../../@core/api/auth.service';
import * as moment from 'moment';

@Component({
  selector: 'skr-add-working-experience-templates',
  templateUrl: './add-working-experience-templates.component.html',
  styleUrls: ['./add-working-experience-templates.component.scss'],
})
export class AddWorkingExperienceTemplatesComponent implements OnInit {
  error = null;
  personnelExperiences: FormArray;
  lengthOfWorkingExperienceForm = 0;
  disabled: boolean;
  isLoading: boolean;
  disabledMinus: boolean;
  id: number;

  constructor(
    private personnelService: PersonnelService,
    private ref: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
    private dialogService: NbDialogService,
    private toastr: NbToastrService,
    private authService: AuthService,
  ) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    if (this.id === 0) {
      this.authService.getUser().subscribe((response: any) => {
        this.id = response.staff_id;
      });
    }
    this.disabledMinus = true;
    this.personnelExperiences = new FormArray([]);
    this.isLoading = false;
  }

  onChangePeriodFrom(item) {
    this.personnelExperiences.controls['working_period_from'].setValue(moment(new Date(item)).toISOString());
  }

  onChangePeriodTo(item) {
    this.personnelExperiences.controls['working_period_to'].setValue(moment(new Date(item)).toISOString());
  }

  popData(lastIndex) {
    if (this.personnelExperiences.length > 0) {
      this.disabledMinus = false;
      this.lengthOfWorkingExperienceForm--;
      this.personnelExperiences.removeAt(parseInt(lastIndex, null) - 1);
      this.lengthOfWorkingExperienceForm = this.personnelExperiences.length;
    }
    if (this.personnelExperiences.length === 0) this.disabledMinus = true;
    this.disabled = false;
  }

  pushData() {
    this.lengthOfWorkingExperienceForm++;
    if (this.lengthOfWorkingExperienceForm > 0) this.disabledMinus = false;
    if (this.lengthOfWorkingExperienceForm === 5) {
      this.disabled = true;
    }

    this.personnelExperiences.push(this.workingExperienceForm());
    this.lengthOfWorkingExperienceForm = this.personnelExperiences.length;
  }

  workingExperienceForm(): FormGroup {
    return new FormGroup({
      employer_name: new FormControl(null, Validators.required),
      position: new FormControl(null),
      location: new FormControl(null),
      working_period_from: new FormControl(null),
      working_period_to: new FormControl(null),
      description: new FormControl(null),
    });
  }

  onCancel() {
    this.router.navigate([`../../${this.id}/profile`], { relativeTo: this.route });
  }

  onSubmit(addWorkingExperienceForm: FormGroupDirective) {
    for (let i = 0; i < this.personnelExperiences.length; i++) {
      const date5 = new Date(this.personnelExperiences.controls[i].get('working_period_from').value).setHours(23, 59, 59, 0);
      this.personnelExperiences.controls[i].get('working_period_from').setValue(moment(new Date(date5))['_i']);
      const date6 = new Date(this.personnelExperiences.controls[i].get('working_period_to').value).setHours(23, 59, 59, 0);
      this.personnelExperiences.controls[i].get('working_period_to').setValue(moment(new Date(date6))['_i']);
    }

    this.personnelService.addWorkingExperience(this.id, this.personnelExperiences.value).subscribe(
      (response: any) => {
        if (response.status) {
          this.toastr.success(' Working Experience successfully added', 'Saved');
          this.onCancel();
        } else {
          this.toastr.danger(response.message, 'Error');
        }
      },
      (err) => {
        this.toastr.danger('Internal Server Error', 'Error');
      },
    );
  }
}
