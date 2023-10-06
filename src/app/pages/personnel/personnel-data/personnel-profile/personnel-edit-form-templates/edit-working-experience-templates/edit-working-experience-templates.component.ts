import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbDialogService, NbToastrService } from '@nebular/theme';
import { PersonnelService } from '../../../../../../@core/api/personnel.service';
import * as moment from 'moment';
import {parseISO} from 'date-fns';

@Component({
  selector: 'skr-edit-working-experience-templates',
  templateUrl: './edit-working-experience-templates.component.html',
  styleUrls: ['./edit-working-experience-templates.component.scss'],
})
export class EditWorkingExperienceTemplatesComponent implements OnInit {
  error = null;
  personnelExperiences: FormArray;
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
  ) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.isLoading = false;
    this.getWorkingExperienceDetails();
  }

  onChangePeriodFrom(item) {
    this.personnelExperiences.controls['working_period_from'].setValue(moment(new Date(item)).toISOString());
  }

  onChangePeriodTo(item) {
    this.personnelExperiences.controls['working_period_to'].setValue(moment(new Date(item)).toISOString());
  }

  workingExperienceForm(workingExperience): FormGroup {
    return new FormGroup({
      staff_working_experience_id: new FormControl(workingExperience.staff_working_experience_id),
      employer_name: new FormControl(workingExperience.employer_name),
      position: new FormControl(workingExperience.position),
      location: new FormControl(workingExperience.location),
      working_period_from: new FormControl(workingExperience.working_period_from),
      working_period_to: new FormControl(workingExperience.working_period_to),
      description: new FormControl(workingExperience.description),
    });
  }

  getWorkingExperienceDetails() {
    this.personnelExperiences = new FormArray([]);
    this.personnelService.getPersonnelWorkingExperience(this.id).subscribe(
      (response) => {
        const experienceList = response.data;
        experienceList.forEach((experience) => {
          if (experience.working_period_from) {
            experience.working_period_from = parseISO(experience.working_period_from);
          }
          if (experience.working_period_to) {
            experience.working_period_to = parseISO(experience.working_period_to);
          }
          this.personnelExperiences.push(this.workingExperienceForm(experience));
        });
        this.ref.detectChanges();
      },
      (error) => {
        this.toastr.danger(' Cannot access server endpoint!', 'Connection Error');
      },
    );
  }

  onDelete(item: any) {
    this.personnelService.deleteWorkingExperience(item, this.id).subscribe(
      (response) => {
        if (response.status) {
          this.toastr.success(' deleted', 'Success');
          this.getWorkingExperienceDetails();
          this.ref.detectChanges();
          this.onCancel();
        } else {
          this.toastr.warning('cannot delete', response.message);
        }
      },
      (error) => {
        this.toastr.danger(' Cannot access server endpoint!', 'Connection Error');
      },
    );
  }

  onCancel() {
    this.router.navigate([`../../${this.id}/profile`], { relativeTo: this.route });
  }

  onSubmit(item, id) {
    const date5 = new Date(this.personnelExperiences.controls[id].get('working_period_from').value).setHours(23, 59, 59, 0);
    this.personnelExperiences.controls[id].get('working_period_from').setValue(moment(new Date(date5))['_i']);
    const date6 = new Date( this.personnelExperiences.controls[id].get('working_period_to').value).setHours(23, 59, 59, 0);
    this.personnelExperiences.controls[id].get('working_period_to').setValue(moment(new Date(date6))['_i']);

    this.personnelService.updateWorkingExperience(item, this.id).subscribe(
      (response) => {
        if (response.status) {
          this.toastr.success(' saved', 'Success');
          this.onCancel();
        } else {
          this.toastr.warning(response.message, 'Error');
        }
      },
      (error) => {
        this.toastr.danger(' Cannot access server endpoint!', 'Connection Error');
      },
    );
  }
}
