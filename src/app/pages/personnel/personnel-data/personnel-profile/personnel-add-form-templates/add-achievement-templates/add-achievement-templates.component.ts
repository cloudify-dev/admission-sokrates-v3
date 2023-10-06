import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, FormGroupDirective, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbDialogService, NbToastrService } from '@nebular/theme';
import { PersonnelService } from '../../../../../../@core/api/personnel.service';
import { AuthService } from '../../../../../../@core/api/auth.service';

@Component({
  selector: 'skr-add-achievement-templates',
  templateUrl: './add-achievement-templates.component.html',
  styleUrls: ['./add-achievement-templates.component.scss'],
})
export class AddAchievementTemplatesComponent implements OnInit {
  error = null;

  personnelAchievements: FormArray;
  lengthOfAchievementForm = 0;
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
    this.personnelAchievements = new FormArray([]);
    this.isLoading = false;
  }

  popData(lastIndex) {
    if (this.personnelAchievements.length > 0) {
      this.disabledMinus = false;
      this.lengthOfAchievementForm--;
      this.personnelAchievements.removeAt(parseInt(lastIndex, null) - 1);
      this.lengthOfAchievementForm = this.personnelAchievements.length;
    }
    if (this.personnelAchievements.length === 0) this.disabledMinus = true;
    this.disabled = false;
  }

  pushData() {
    this.lengthOfAchievementForm++;
    if (this.lengthOfAchievementForm > 0) this.disabledMinus = false;
    if (this.lengthOfAchievementForm === 5) {
      this.disabled = true;
    }

    this.personnelAchievements.push(this.achievementForm());
    this.lengthOfAchievementForm = this.personnelAchievements.length;
  }

  achievementForm(): FormGroup {
    return new FormGroup({
      achievement: new FormControl(null, Validators.required),
      event_name: new FormControl(null),
      year: new FormControl(null),
      description: new FormControl(null),
    });
  }

  onCancel() {
    this.router.navigate([`../../${this.id}/profile`], { relativeTo: this.route });
  }

  onSubmit(achievementForm: FormGroupDirective) {
    this.personnelService.addAchievements(this.id, this.personnelAchievements.value).subscribe(
      (response: any) => {
        if (response.status) {
          this.toastr.success('Achievement successfully added', 'Saved');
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
