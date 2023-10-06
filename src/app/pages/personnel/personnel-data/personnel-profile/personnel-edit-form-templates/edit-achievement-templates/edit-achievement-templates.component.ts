import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbDialogService, NbToastrService } from '@nebular/theme';
import { PersonnelService } from '../../../../../../@core/api/personnel.service';

@Component({
  selector: 'skr-edit-achievement-templates',
  templateUrl: './edit-achievement-templates.component.html',
  styleUrls: ['./edit-achievement-templates.component.scss'],
})
export class EditAchievementTemplatesComponent implements OnInit {

  error = null;

  personnel_achievements: FormArray;
  disabled: boolean;
  isLoading: boolean;
  id: number;

  constructor(

    private fb: FormBuilder,
    private personnelService: PersonnelService,
    private ref: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
    private dialogService: NbDialogService,
    private toastr: NbToastrService,
  ) { }

  ngOnInit(): void {

    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.personnel_achievements = this.fb.array([]);
    this.isLoading = false;
    this.getAchievementDetails();
  }

  getAchievementDetails() {

    this.personnel_achievements = this.fb.array([]);
    this.personnelService.getPersonnelAchievements(this.id)
      .subscribe(
        (response) => {
              const achievementList = response.data;
              achievementList.forEach(element => {
                const achievement = this.fb.group({

                  achievement: element.achievement,
                  event_name:  element.event_name,
                  year: element.year,
                  description: element.description,
                  staff_achievement_id: element.staff_achievement_id,

                });
                this.personnel_achievements.push(achievement);
              });
              this.ref.detectChanges();

        },
        error => {
          this.toastr.danger(' Cannot access server endpoint!', 'Connection Error');
        });
  }


  onDelete(item: any) {

    this.personnelService.deleteAchievement(item, this.id)
    .subscribe((response) => {
      if (response.status) {
         this.toastr.success(' deleted', 'Success');
         this.getAchievementDetails();
         this.onCancel();
      } else {
          this.toastr.warning(response.message, 'Error');
      }
    },
    error => {
      this.toastr.danger(' Cannot access server endpoint!', 'Connection Error');

    });

  }

  onSubmit(value) {

    this.personnelService.updateAchievement(value, this.id)
      .subscribe(
        (response) => {
          if (response.status) {

            this.toastr.success(' saved', 'Success');
            this.getAchievementDetails();
            this.ref.detectChanges();
            this.onCancel();
          } else {
            this.toastr.warning(response.message, 'Error');
          }
        },
        error => {

          this.toastr.danger(' Cannot access server endpoint!', 'Connection Error');
        });
  }

  onCancel() {
    this.router.navigate([`../../${this.id}/profile`], { relativeTo: this.route });
  }

}
