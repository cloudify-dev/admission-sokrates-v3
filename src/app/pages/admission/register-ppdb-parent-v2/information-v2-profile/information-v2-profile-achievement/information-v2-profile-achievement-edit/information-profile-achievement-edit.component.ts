import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbToastrService } from '@nebular/theme';
import { AdmissionService } from '../../../../../../@core/api/admission.service';
import { code } from '../../../../../../@core/data/code';

@Component({
  selector: 'skr-information-profile-achievement-edit',
  templateUrl: './information-profile-achievement-edit.component.html',
  styleUrls: ['./information-profile-achievement-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InformationV2RegisterPpdbProfileAchievementEditComponent implements OnInit {
  loading = {
    profile: false,
    save: false,
  };

  subscription = {
    profile: null,
    save: null,
  };

  achievementTypes = ['Sains', 'Art', 'Sport', 'Other'];
  achievementLevels = ['School', 'Urban Village', 'Districts', 'Province', 'National', 'International'];
  years = [];
  scholarshipTypes = ['Student Achievement', 'Poor Students', 'Education', 'Superior'];

  data = {
    achievements: [],
    scholarships: [],
    removed_achievements: [],
    removed_scholarships: [],
  };

  error = null;
  candidate_id = null;
  form: FormGroup;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    const currentYear = new Date().getFullYear();
    for (let i = currentYear; i >= currentYear - 19; i--) {
      this.years.push(i);
    }
    this.getParams();
    this.initForm();
  }

  getParams(): void {
    this.route.params.subscribe((params) => {
      const candidateId = +params.candidate_id;
      candidateId ? this.getCandidateDetailById(candidateId) : this.getCandidateDetailByUuid();
    });
  }

  getCandidateDetailById(candidateId: number): void {
    if (this.subscription.profile) {
      this.subscription.profile.unsubscribe();
    }

    this.loading.profile = true;
    this.subscription.profile = this.admissionService.candidateDetail(candidateId).subscribe(
      (res) => {
        if (res.status) {
          this.candidate_id = res.data.candidate.candidate_id;
          this.data.achievements = res.data.achievements;
          this.data.scholarships = res.data.scholarships;
          this.patchValue();
        } else {
          this.error = res.message;
          this.toastr.danger(this.error, code.error.error);
        }
        this.loading.profile = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(this.error, code.error.error);
        this.loading.profile = false;
        this.ref.detectChanges();
      },
    );
  }

  getCandidateDetailByUuid(): void {
    if (this.subscription.profile) {
      this.subscription.profile.unsubscribe();
    }

    this.loading.profile = true;
    this.subscription.profile = this.admissionService.candidateMe().subscribe(
      (res) => {
        if (res.status) {
          this.candidate_id = res.data.candidate.candidate_id;
          this.data.achievements = res.data.achievements;
          this.data.scholarships = res.data.scholarships;
          this.patchValue();
        } else {
          this.error = res.message;
          this.toastr.danger(this.error, code.error.error);
        }
        this.loading.profile = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(this.error, code.error.error);
        this.loading.profile = false;
        this.ref.detectChanges();
      },
    );
  }

  initForm(): void {
    this.form = new FormGroup({
      achievement: new FormGroup({
        achievements: new FormArray([]),
      }),
      scholarship: new FormGroup({
        scholarships: new FormArray([]),
      }),
    });
  }

  patchValue(): void {
    if (this.data.achievements !== null || this.data.achievements.length === 0) {
      this.data.achievements.forEach((achievement) => {
        this.onPushAchievement(achievement);
      });
    }

    if (this.data.scholarships !== null || this.data.scholarships.length === 0) {
      this.data.scholarships.forEach((scholarship) => {
        this.onPushScholarship(scholarship);
      });
    }
  }

  onGetAchievement(): FormArray {
    return this.form.get('achievement').get('achievements') as FormArray;
  }

  onPushAchievement(achievement: any = null): void {
    this.onGetAchievement().push(this.onNewAchievement(achievement));
  }

  onPopAchievement(): void {
    if (this.onGetAchievement().length > 0) {
      this.data.removed_achievements.push(this.onGetAchievement().at(this.onGetAchievement().length - 1).value);
      this.onGetAchievement().removeAt(this.onGetAchievement().length - 1);
    }
  }

  onRemoveAchievementAt(index: number): void {
    this.data.removed_achievements.push(this.onGetAchievement().at(index).value);
    this.onGetAchievement().removeAt(index);
  }

  onGetScholarship(): FormArray {
    return this.form.get('scholarship').get('scholarships') as FormArray;
  }

  onPushScholarship(scholarship: any = null): void {
    this.onGetScholarship().push(this.onNewScholarship(scholarship));
  }

  onPopScholarship(): void {
    if (this.onGetScholarship().length > 0) {
      this.data.removed_scholarships.push(this.onGetScholarship().at(this.onGetScholarship().length - 1).value);
      this.onGetScholarship().removeAt(this.onGetScholarship().length - 1);
    }
  }

  onRemoveScholarshipAt(index: number): void {
    this.data.removed_scholarships.push(this.onGetScholarship().at(index).value);
    this.onGetScholarship().removeAt(index);
  }

  onNewAchievement(achievement: any = null): FormGroup {
    return new FormGroup({
      candidate_id: new FormControl(this.candidate_id),
      achievement_id: new FormControl(achievement ? achievement.achievement_id : null),
      achievement_category: new FormControl(achievement ? achievement.achievement_category : null, Validators.required),
      achievement_name: new FormControl(achievement ? achievement.achievement_name : null, Validators.required),
      achievement_level: new FormControl(achievement ? achievement.achievement_level : null),
      achievement_year: new FormControl(achievement ? achievement.achievement_year : null),
      promoter_name: new FormControl(achievement ? achievement.promoter_name : null),
    });
  }

  onNewScholarship(scholarship: any = null): FormGroup {
    return new FormGroup({
      candidate_id: new FormControl(this.candidate_id),
      scholarship_id: new FormControl(scholarship ? scholarship.scholarship_id : null),
      scholarship_type: new FormControl(scholarship ? scholarship.scholarship_type : null, Validators.required),
      description: new FormControl(scholarship ? scholarship.description : null),
      scholarship_year_start: new FormControl(scholarship ? scholarship.scholarship_year_start : null),
      scholarship_year_end: new FormControl(scholarship ? scholarship.scholarship_year_end : null),
    });
  }

  onCancel(): void {
    this.router.navigate(['../../profile'], { relativeTo: this.route });
  }

  onSubmit(): void {
    if (this.subscription.save) {
      this.subscription.save.unsubscribe();
    }

    this.loading.save = true;
    this.subscription.save = this.admissionService
      .candidateAchievementUpdate(this.candidate_id, {
        achievements: this.form.value.achievement.achievements,
        scholarships: this.form.value.scholarship.scholarships,
        removed_achievements: this.data.removed_achievements
          .filter((i) => i.achievement_id !== null)
          .map((i) => +i.achievement_id),
        removed_scholarships: this.data.removed_scholarships
          .filter((i) => i.scholarship_id !== null)
          .map((i) => +i.scholarship_id),
      })
      .subscribe(
        (res) => {
          if (res.status) {
            this.toastr.success(code.success.data_updated, code.success.success);
            this.onCancel();
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.save = false;
          this.ref.detectChanges();
        },
        (err) => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.save = false;
          this.ref.detectChanges();
        },
      );
  }
}
