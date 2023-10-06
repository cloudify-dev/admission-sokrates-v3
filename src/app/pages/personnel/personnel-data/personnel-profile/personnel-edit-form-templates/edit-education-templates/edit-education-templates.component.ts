import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbDialogService, NbToastrService } from '@nebular/theme';
import { PersonnelService } from '../../../../../../@core/api/personnel.service';
import * as moment from 'moment';
import {parseISO} from 'date-fns';

@Component({
  selector: 'skr-edit-education-templates',
  templateUrl: './edit-education-templates.component.html',
  styleUrls: ['./edit-education-templates.component.scss'],
})
export class EditEducationTemplatesComponent implements OnInit {
  error = null;
  personnelEducations: FormArray;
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
    this.getEducationDetails();
  }

  educationForm(education): FormGroup {
    return new FormGroup({
      staff_education_id: new FormControl(education.staff_education_id),
      institution_name: new FormControl(education.institution_name, Validators.required),
      enrolled_from: new FormControl(education.enrolled_from),
      enrolled_to: new FormControl(education.enrolled_to),
      graduated: new FormControl(education.graduated),
      degree: new FormControl(education.degree),
      field_of_study: new FormControl(education.field_of_study),
      grade: new FormControl(education.grade),
    });
  }

  onChangePeriodFrom(item) {
    this.personnelEducations.controls['enrolled_from'].setValue(moment(new Date(item)).toISOString());
  }

  onChangePeriodTo(item) {
    this.personnelEducations.controls['enrolled_to'].setValue(moment(new Date(item)).toISOString());
  }

  getEducationDetails() {
    this.personnelEducations = new FormArray([]);
    this.personnelService.getPersonnelEducation(this.id).subscribe(
      (response) => {
        if (response.status) {
          const educationList = response.data;
          educationList.forEach((education) => {
            if (education.enrolled_from) {
              education.enrolled_from = parseISO(education.enrolled_from);
            }
            if (education.enrolled_to) {
              education.enrolled_to = parseISO(education.enrolled_to);
            }
            this.personnelEducations.push(this.educationForm(education));
          });
          this.ref.detectChanges();
        }
      },
      (error) => {
        this.toastr.danger(' Cannot access server endpoint!', 'Connection Error');
      },
    );
  }

  onGraduatedPersonnel(bool, item) {
    item.graduated = bool;
  }

  onDelete(item: any) {
    this.personnelService.deleteEducation(item, this.id).subscribe(
      (response) => {
        if (response.status) {
          this.toastr.success(' deleted', 'Success');
          this.ref.detectChanges();
          this.getEducationDetails();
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

  onSubmit(item, id) {

    const date5 = new Date(this.personnelEducations.controls[id].get('enrolled_from').value).setHours(23, 59, 59, 0);
    this.personnelEducations.controls[id].get('enrolled_from').setValue(moment(new Date(date5))['_i']);
    const date6 = new Date( this.personnelEducations.controls[id].get('enrolled_to').value).setHours(23, 59, 59, 0);
    this.personnelEducations.controls[id].get('enrolled_to').setValue(moment(new Date(date6))['_i']);

    this.personnelService.updateEducations(item.value, this.id).subscribe(
      (response) => {
        if (response.status) {
          this.toastr.success(' saved', 'Success');
          this.ref.detectChanges();
          this.getEducationDetails();
          this.onCancel();
        } else {
          this.toastr.warning(response.message, 'Failed');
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
}
