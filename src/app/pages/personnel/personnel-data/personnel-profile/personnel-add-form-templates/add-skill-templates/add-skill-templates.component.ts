import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, FormGroupDirective, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbDialogService, NbToastrService } from '@nebular/theme';
import { PersonnelService } from '../../../../../../@core/api/personnel.service';
import { AuthService } from '../../../../../../@core/api/auth.service';
import * as moment from 'moment';

@Component({
  selector: 'skr-add-skill-templates',
  templateUrl: './add-skill-templates.component.html',
  styleUrls: ['./add-skill-templates.component.scss'],
})
export class AddSkillTemplatesComponent implements OnInit {
  error = null;
  personnelSkills: FormArray;
  lengthOfPersonnelSkillForm = 0;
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
    this.personnelSkills = new FormArray([]);
    this.isLoading = false;
  }

  onChangeLearningPeriodFrom(item) {
    this.personnelSkills.controls['learning_period_from'].setValue(moment(new Date(item)).toISOString());
  }

  onChangeLearningPeriodTo(item) {
    this.personnelSkills.controls['learning_period_to'].setValue(moment(new Date(item)).toISOString());
  }

  popData(lastIndex) {
    if (this.personnelSkills.length > 0) {
      this.disabledMinus = false;
      this.lengthOfPersonnelSkillForm--;
      this.personnelSkills.removeAt(parseInt(lastIndex, null) - 1);
      this.lengthOfPersonnelSkillForm = this.personnelSkills.length;
    }
    if (this.personnelSkills.length === 0) this.disabledMinus = true;
    this.disabled = false;
  }

  pushData() {
    this.lengthOfPersonnelSkillForm++;
    if (this.lengthOfPersonnelSkillForm > 0) this.disabledMinus = false;
    if (this.lengthOfPersonnelSkillForm === 5) {
      this.disabled = true;
    }

    this.personnelSkills.push(this.skillForm());
    this.lengthOfPersonnelSkillForm = this.personnelSkills.length;
  }

  skillForm(): FormGroup {
    return new FormGroup({
      certification_training: new FormControl(null, Validators.required),
      institution_vendor: new FormControl(null),
      learning_period_from: new FormControl(null),
      learning_period_to: new FormControl(null),
      description: new FormControl(null),
    });
  }

  onCancel() {
    this.router.navigate([`../../${this.id}/profile`], { relativeTo: this.route });
  }

  onSubmit(skillForm: FormGroupDirective) {
    for (let i = 0; i < this.personnelSkills.length; i++) {
      const date5 = new Date(this.personnelSkills.controls[i].get('learning_period_from').value).setHours(23, 59, 59, 0);
      this.personnelSkills.controls[i].get('learning_period_from').setValue(moment(new Date(date5))['_i']);
      const date6 = new Date(this.personnelSkills.controls[i].get('learning_period_to').value).setHours(23, 59, 59, 0);
      this.personnelSkills.controls[i].get('learning_period_to').setValue(moment(new Date(date6))['_i']);
    }

    this.personnelService.addPersonnelSkills(this.id, this.personnelSkills.value).subscribe(
      (response: any) => {
        if (response.status) {
          this.toastr.success(' Skill information successfully added', 'Saved');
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
