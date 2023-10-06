import { ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PersonnelService } from '../../../../../../@core/api/personnel.service';
import { PersonnelModel } from '../../../../../../@core/data/personnel';
import { PersonnelAchievementModel } from '../../../../../../@core/data/personnel-achievement';
import { AuthService } from '../../../../../../@core/api/auth.service';

@Component({
  selector: 'skr-personnel-achievement-templates',
  templateUrl: './personnel-achievement-templates.component.html',
  styleUrls: ['./personnel-achievement-templates.component.scss'],
})
export class PersonnelAchievementTemplatesComponent implements OnInit {
  error = null;
  loading = false;
  id: number;

  @Input() staff: PersonnelModel;

  achievements: PersonnelAchievementModel[] = null;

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
      this.getAchievements();
    });
  }

  getAchievements() {
    this.personnelService.getPersonnelAchievements(this.id).subscribe(
      (res) => {
        if (res.status) {
          this.achievements = res.data;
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
    this.router.navigate([`../../${this.id}/add-achievement`], { relativeTo: this.route });
  }

  edit() {
    this.router.navigate([`../../${this.id}/edit-achievement`], { relativeTo: this.route });
  }
}
