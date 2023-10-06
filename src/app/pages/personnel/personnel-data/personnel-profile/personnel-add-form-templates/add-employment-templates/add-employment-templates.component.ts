import { ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, FormGroupDirective, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbDialogService, NbToastrService } from '@nebular/theme';
import { PersonnelService } from '../../../../../../@core/api/personnel.service';
import { PersonnelModel } from '../../../../../../@core/data/personnel';
import { AuthService } from '../../../../../../@core/api/auth.service';
import * as moment from 'moment';

@Component({
  selector: 'skr-add-employment-templates',
  templateUrl: './add-employment-templates.component.html',
  styleUrls: ['./add-employment-templates.component.scss'],
})
export class AddEmploymentTemplatesComponent implements OnInit {
  error = null;

  personnelEmployments: FormArray;
  lengthOfEmploymentForm = 0;
  disabled: boolean;
  isLoading = true;
  disabledMinus: boolean;
  id: number;
  formValid = true;

  @Input() staff: PersonnelModel = null;

  constructor(
    private fb: FormBuilder,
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
    this.personnelEmployments = new FormArray([]);
    this.isLoading = false;
  }

  onChangePeriodFrom(item) {
    this.personnelEmployments.controls['employment_period_from'].setValue(moment(new Date(item)).toISOString());
  }

  onChangePeriodTo(item) {
    this.personnelEmployments.controls['employment_period_to'].setValue(moment(new Date(item)).toISOString());
  }

  popData(lastIndex) {
    if (this.personnelEmployments.length > 0) {
      this.disabledMinus = false;
      this.lengthOfEmploymentForm--;
      this.personnelEmployments.removeAt(parseInt(lastIndex, null) - 1);
      this.lengthOfEmploymentForm = this.personnelEmployments.length;
    }
    if (this.personnelEmployments.length === 0) this.disabledMinus = true;
    this.disabled = false;
  }

  pushData() {
    this.lengthOfEmploymentForm++;
    if (this.lengthOfEmploymentForm > 0) this.disabledMinus = false;
    if (this.lengthOfEmploymentForm === 5) {
      this.disabled = true;
    }

    this.personnelEmployments.push(this.employmentForm());
    this.lengthOfEmploymentForm = this.personnelEmployments.length;
  }

  employmentForm(): FormGroup {
    return new FormGroup({
      department: new FormControl(null, Validators.required),
      teaching_role: new FormControl(null, Validators.required),
      class: new FormControl(null, Validators.required),
      position: new FormControl(null, Validators.required),
      subject: new FormControl(null, Validators.required),
      employment_type: new FormControl(null, Validators.required),
      employment_period_from: new FormControl(null, Validators.required),
      employment_period_to: new FormControl(null, Validators.required),
    });
  }

  onCancel() {
    this.router.navigate([`../../${this.id}/profile`], { relativeTo: this.route });
  }

  onSubmit(addEmploymentForm: FormGroupDirective) {
    for (let i = 0; i < this.personnelEmployments.length; i++) {
      const date5 = new Date(this.personnelEmployments.controls[i].get('employment_period_from').value).setHours(23, 59, 59, 0);
      this.personnelEmployments.controls[i].get('employment_period_from').setValue(moment(new Date(date5))['_i']);
      const date6 = new Date(this.personnelEmployments.controls[i].get('employment_period_to').value).setHours(23, 59, 59, 0);
      this.personnelEmployments.controls[i].get('employment_period_to').setValue(moment(new Date(date6))['_i']);
    }

    this.personnelService.addPersonnelEmployment(this.id, this.personnelEmployments.value).subscribe(
      (response: any) => {
        if (response.status) {
          this.toastr.success('Personnel Employment successfully added', 'Saved');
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
