import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, FormGroupDirective, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbDialogService, NbToastrService } from '@nebular/theme';
import { PersonnelService } from '../../../../../../@core/api/personnel.service';
import { AuthService } from '../../../../../../@core/api/auth.service';
import * as moment from 'moment';

@Component({
  selector: 'skr-add-education-templates',
  templateUrl: './add-education-templates.component.html',
  styleUrls: ['./add-education-templates.component.scss'],
})
export class AddEducationTemplatesComponent implements OnInit {
  error = null;
  personnelEducations: FormArray;
  lengthOfPersonnelEducationForm = 0;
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
    this.personnelEducations = new FormArray([]);
    this.isLoading = false;
  }

  onChangePeriodFrom(item) {
    this.personnelEducations.controls['enrolled_from'].setValue(moment(new Date(item)).toISOString());
  }

  onChangePeriodTo(item) {
    this.personnelEducations.controls['enrolled_to'].setValue(moment(new Date(item)).toISOString());
  }

  popData(lastIndex) {
    if (this.personnelEducations.length > 0) {
      this.disabledMinus = false;
      this.lengthOfPersonnelEducationForm--;
      this.personnelEducations.removeAt(parseInt(lastIndex, null) - 1);
      this.lengthOfPersonnelEducationForm = this.personnelEducations.length;
    }
    if (this.personnelEducations.length === 0) this.disabledMinus = true;
    this.disabled = false;
  }

  pushData() {
    this.lengthOfPersonnelEducationForm++;
    if (this.lengthOfPersonnelEducationForm > 0) this.disabledMinus = false;
    if (this.lengthOfPersonnelEducationForm === 5) {
      this.disabled = true;
    }

    this.personnelEducations.push(this.newEducation());
    this.lengthOfPersonnelEducationForm = this.personnelEducations.length;
  }

  newEducation(): FormGroup {
    return new FormGroup({
      institution_name: new FormControl(null, Validators.required),
      enrolled_from: new FormControl(null),
      enrolled_to: new FormControl(null),
      graduated: new FormControl(null),
      degree: new FormControl(null),
      field_of_study: new FormControl(null),
      grade: new FormControl(null),
    });
  }

  onCancel() {
    this.router.navigate([`../../${this.id}/profile`], { relativeTo: this.route });
  }

  onSubmit(addEducationForm: FormGroupDirective) {
    for (let i = 0; i < this.personnelEducations.length; i++) {
      const date5 = new Date(this.personnelEducations.controls[i].get('enrolled_from').value).setHours(23, 59, 59, 0);
      this.personnelEducations.controls[i].get('enrolled_from').setValue(moment(new Date(date5))['_i']);
      const date6 = new Date(this.personnelEducations.controls[i].get('enrolled_to').value).setHours(23, 59, 59, 0);
      this.personnelEducations.controls[i].get('enrolled_to').setValue(moment(new Date(date6))['_i']);
    }

    this.personnelService.addPersonnelEducations(this.id, this.personnelEducations.value).subscribe(
      (response: any) => {
        if (response.status) {
          this.toastr.success(' Education information successfully added', 'Saved');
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

  onGraduatedPersonnel(item, index) {
    this.personnelEducations.controls[index]['controls'].graduated.setValue(item === true ? item : false);
  }
}
