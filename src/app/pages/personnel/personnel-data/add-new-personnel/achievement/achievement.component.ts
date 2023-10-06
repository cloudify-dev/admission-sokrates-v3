import {ChangeDetectorRef, Component, EventEmitter, Input, OnInit, Output, ViewChild} from '@angular/core';
import {FormArray, FormBuilder, FormControl, FormGroup, FormGroupDirective, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbDialogService, NbToastrService} from '@nebular/theme';
import {PersonnelService} from '../../../../../@core/api/personnel.service';
import {parse, stringify} from 'flatted';

@Component({
  selector: 'skr-achievement',
  templateUrl: './achievement.component.html',
  styleUrls: ['./achievement.component.scss'],
})
export class AchievementComponent implements OnInit {

  @Input()
  personnelAchievementFormGroup: FormGroup;

  @Input()
  personnelAchievementGroup: number;

  @Output()
  personnelAchievementFormGroupChange = new EventEmitter<FormGroup>();

  @Output()
  onNext = new EventEmitter();

  @Output()
  onPrev = new EventEmitter();

  lengthOfAchievementForm = 0;
  disabled: boolean;
  disabledMinus: boolean;
  isLoading = true;

  constructor(
    private fb: FormBuilder,
    private personnelService: PersonnelService,
    private ref: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
    private dialogService: NbDialogService,
    private toastr: NbToastrService,

  ) {
  }
  ngOnInit(): void {
    this.disabledMinus = true;
    this.personnelAchievementFormGroup = new FormGroup({
      'achievement': new FormArray([]),
    });

    this.personnelAchievementFormGroup.statusChanges
      .subscribe(res => {
        this.personnelAchievementFormGroupChange.emit(this.personnelAchievementFormGroup);
      });

    this.isLoading = false;
  }

  achievementArray(): FormArray {
    return this.personnelAchievementFormGroup.controls['achievement'] as FormArray;
  }

  popData(lastIndex) {
    if (this.achievementArray().length > 0) {
      this.disabledMinus = false;
      this.lengthOfAchievementForm--;
      this.achievementArray().removeAt(parseInt(lastIndex, 10) - 1);
      this.lengthOfAchievementForm = this.achievementArray().length;
    }
    if (this.achievementArray().length === 0) this.disabledMinus = true;
    this.disabled = false;
  }

  pushData() {
    this.lengthOfAchievementForm++;
    if (this.lengthOfAchievementForm > 0) this.disabledMinus = false;
    if (this.lengthOfAchievementForm === 5) {
      this.disabled = true;
    }

    this.achievementArray().push(this.newAchievement());
    this.lengthOfAchievementForm = this.achievementArray().length;
  }

  newAchievement(): FormGroup {
    return new FormGroup({
      achievement: new FormControl(null, Validators.required),
      event_name: new FormControl(null),
      year: new FormControl(null),
      description: new FormControl(null),
    });
  }

  onClickNext() {
    this.isLoading = true;
    this.onNext.emit(true);
    this.isLoading = false;
  }

  onClickPrev() {
    this.onPrev.emit(null);
  }

  onCancel() {
    this.router.navigate(['../'], { relativeTo: this.route });
  }

  onSubmit() {
    this.onNext.emit(this.personnelAchievementFormGroup.value);
  }


  onSubmitData() {
    const value = this.personnelAchievementFormGroup.value;
    this.personnelService.addPersonnel(value)
      .subscribe(
        (response: any) => {
          if (response.status) {
            this.isLoading = false;
            this.toastr.success('staff data successfully added', 'Saved');
            this.onCancel();
          } else {
            this.toastr.danger(response.message, 'Error');
          }
        }, err => {
          this.toastr.danger(`Internal Server ${err} `, 'Error');
        });
  }
}
