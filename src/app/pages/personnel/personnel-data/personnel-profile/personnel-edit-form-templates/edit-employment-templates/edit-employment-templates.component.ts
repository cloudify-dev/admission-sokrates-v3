import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import {FormArray, FormBuilder, FormGroup, NgForm} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbDialogService, NbToastrService } from '@nebular/theme';
import { PersonnelService } from '../../../../../../@core/api/personnel.service';
import { PersonnelEmploymentModel } from '../../../../../../@core/data/personnel-employment';
import { parseISO, format } from 'date-fns';
import * as moment from 'moment';

@Component({
  selector: 'skr-edit-employment-templates',
  templateUrl: './edit-employment-templates.component.html',
  styleUrls: ['./edit-employment-templates.component.scss'],
})
export class EditEmploymentTemplatesComponent implements OnInit {
  error = null;

  personnel_employments: FormArray;
  lengthOfEmploymentForm = 0;
  disabled: boolean;
  isLoading: boolean;
  disabledMinus: boolean;
  id: number;

  from: string;
  to: string;
  errorDate: boolean;

  periodFrom = {};
  periodTo = {};

  constructor(
    private fb: FormBuilder,
    private personnelService: PersonnelService,
    private ref: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
    private dialogService: NbDialogService,
    private toastr: NbToastrService,
  ) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.personnel_employments = this.fb.array([]);
    this.isLoading = false;
    this.getEmploymentDetails();
  }

  onChangePeriodFrom(item, id) {
    this.personnel_employments[id].controls['employment_period_from'].setValue(moment(new Date(item)).toISOString());
  }

  onChangePeriodTo(item, id) {
    this.personnel_employments[id].controls['employment_period_to'].setValue(moment(new Date(item)).toISOString());
  }

  getEmploymentDetails() {
    this.personnel_employments = this.fb.array([]);
    this.personnelService.getPersonnelEmployments(this.id).subscribe(
      (response) => {
        const employmentList = response.data;
        this.lengthOfEmploymentForm = employmentList.length;
        employmentList.forEach((element) => {
           const employment = this.fb.group({
            staff_employment_id: element.staff_employment_id,
            department: element.department,
            teaching_role: element.teaching_role,
            class: element.class,
            position: element.position,
            subject: element.subject,
            employment_type: element.employment_type,
            employment_period_from: parseISO(element.employment_period_from),
            employment_period_to: parseISO(element.employment_period_to),
          });
          this.personnel_employments.push(employment);
        });
        this.ref.detectChanges();
      },
      (error) => {
        this.toastr.danger(' Cannot access server endpoint!', 'Connection Error');
      },
    );

  }

  fromChange(value) {
    this.from = value;
    if (this.from > this.to && this.to) {
      this.errorDate = true;
    } else {
      this.errorDate = false;
    }
  }

  toChange(value) {
    this.to = value;

    if (this.from > this.to) {
      this.errorDate = true;
    } else {
      this.errorDate = false;
    }
  }

  onCancel() {
    this.router.navigate([`../../${this.id}/profile`], { relativeTo: this.route });
  }

  onDelete(item: any) {
    this.personnelService.deleteEmployment(item, this.id).subscribe(
      (response) => {
        if (response.status) {
          this.toastr.success(' deleted', 'Success');
          this.getEmploymentDetails();
          this.ref.detectChanges();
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
    const date5 = new Date(this.personnel_employments.controls[id].get('employment_period_from').value).setHours(23, 59, 59, 0);
    this.personnel_employments.controls[id].get('employment_period_from').setValue(moment(new Date(date5))['_i']);
    const date6 = new Date( this.personnel_employments.controls[id].get('employment_period_to').value).setHours(23, 59, 59, 0);
    this.personnel_employments.controls[id].get('employment_period_to').setValue(moment(new Date(date6))['_i']);
    this.personnelService.updateEmployment(this.personnel_employments.controls[id].value, this.id).subscribe(
      (response) => {
        if (response.status) {
          this.toastr.success(' saved', 'Success');
          this.ref.detectChanges();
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
