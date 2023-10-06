import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbDialogService, NbToastrService } from '@nebular/theme';
import { parseISO } from 'date-fns';
import { PersonnelService } from '../../../../../../@core/api/personnel.service';
import * as moment from 'moment';

@Component({
  selector: 'skr-edit-skills-templates',
  templateUrl: './edit-skills-templates.component.html',
  styleUrls: ['./edit-skills-templates.component.scss'],
})
export class EditSkillsTemplatesComponent implements OnInit {
  error = null;
  personnelSkills: FormArray;
  disabled: boolean;
  isLoading: boolean;
  disabledMinus: boolean;
  id: number;

  from: string;
  to: string;
  errorDate: boolean;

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
    this.getSkillDetails();
  }

  onChangePeriodFrom(item, id) {
    this.personnelSkills[id].controls['learning_period_from'].setValue(moment(new Date(item)).toISOString());
  }

  onChangePeriodTo(item, id) {
    this.personnelSkills[id].controls['learning_period_to'].setValue(moment(new Date(item)).toISOString());
  }

  skillForm(skill): FormGroup {
    return new FormGroup({
      staff_skill_id: new FormControl(skill.staff_skill_id),
      certification_training: new FormControl(skill.certification_training, Validators.required),
      institution_vendor: new FormControl(skill.institution_vendor),
      learning_period_from: new FormControl(skill.learning_period_from),
      learning_period_to: new FormControl(skill.learning_period_to),
      description: new FormControl(skill.description),
    });
  }

  getSkillDetails() {
    this.personnelSkills = new FormArray([]);
    this.personnelService.getPersonnelSkills(this.id).subscribe(
      (response) => {
        const skillList = response.data;
        skillList.forEach((skill) => {
          if (skill.learning_period_from) {
            skill.learning_period_from = parseISO(skill.learning_period_from);
          }
          if (skill.learning_period_to) {
            skill.learning_period_to = parseISO(skill.learning_period_to);
          }

          this.personnelSkills.push(this.skillForm(skill));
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

  onDelete(item: any) {
    this.personnelService.deleteSkill(item, this.id).subscribe(
      (response) => {
        if (response.status) {
          this.toastr.success(' deleted', 'Success');
          this.ref.detectChanges();
          this.getSkillDetails();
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

  onCancel() {
    this.router.navigate([`../../${this.id}/profile`], { relativeTo: this.route });
  }

  onSubmit(value, id) {
    const date5 = new Date(this.personnelSkills.controls[id].get('learning_period_from').value).setHours(23, 59, 59, 0);
    this.personnelSkills.controls[id].get('learning_period_from').setValue(moment(new Date(date5))['_i']);
    const date6 = new Date( this.personnelSkills.controls[id].get('learning_period_to').value).setHours(23, 59, 59, 0);
    this.personnelSkills.controls[id].get('learning_period_to').setValue(moment(new Date(date6))['_i']);
    this.personnelService.updateSkills(value, this.id).subscribe(
      (response) => {
        if (response.status) {
          this.toastr.success(' saved', 'Success');
          this.getSkillDetails();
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
