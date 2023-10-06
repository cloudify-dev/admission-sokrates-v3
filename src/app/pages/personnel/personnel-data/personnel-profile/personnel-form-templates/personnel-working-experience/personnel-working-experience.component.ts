import { ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PersonnelService } from '../../../../../../@core/api/personnel.service';
import { PersonnelModel } from '../../../../../../@core/data/personnel';
import { WorkingExperienceModel } from '../../../../../../@core/data/personnel-working';
import { AuthService } from '../../../../../../@core/api/auth.service';

@Component({
  selector: 'skr-personnel-working-experience',
  templateUrl: './personnel-working-experience.component.html',
  styleUrls: ['./personnel-working-experience.component.scss'],
})
export class PersonnelWorkingExperienceComponent implements OnInit {
  error = null;
  loading = false;
  id: number;

  @Input() staff: PersonnelModel;

  PersonnelExperiences: WorkingExperienceModel[] = null;

  constructor(
    private ref: ChangeDetectorRef,
    private route: ActivatedRoute,
    private router: Router,
    private personnelService: PersonnelService,
    private authService: AuthService,
  ) {}

  ngOnInit(): void {
    this.authService.getUser().subscribe((response: any) => {
      this.id = Number(this.route.snapshot.paramMap.get('id'));
      if (this.id === 0) {
        this.id = response.staff_id;
      }
      this.getWorkingExperiences();
    });
  }

  getWorkingExperiences() {
    this.personnelService.getPersonnelWorkingExperience(this.id).subscribe(
      (res) => {
        if (res.status) {
          this.PersonnelExperiences = res.data;
          this.loading = false;
          this.ref.detectChanges();
        } else {
          this.loading = false;
          this.error = res.message;
          this.ref.detectChanges();
        }
      },
      (error) => {
        this.loading = false;
      },
    );
  }

  add() {
    this.router.navigate([`../../${this.id}/add-working-experience`], { relativeTo: this.route });
  }

  edit() {
    this.router.navigate([`../../${this.id}/edit-working-experience`], { relativeTo: this.route });
  }
}
