import { ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PersonnelService } from '../../../../../../@core/api/personnel.service';
import { PersonnelModel } from '../../../../../../@core/data/personnel';
import { PersonnelSkillModel } from '../../../../../../@core/data/personnel-skills';
import { AuthService } from '../../../../../../@core/api/auth.service';

@Component({
  selector: 'skr-personnel-skill-templates',
  templateUrl: './personnel-skill-templates.component.html',
  styleUrls: ['./personnel-skill-templates.component.scss'],
})
export class PersonnelSkillTemplatesComponent implements OnInit {
  error = null;
  loading = false;
  id: number;

  @Input() staff: PersonnelModel;

  personnelSKills: PersonnelSkillModel[] = null;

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
      this.getSkills();
    });
  }

  getSkills() {
    this.personnelService.getPersonnelSkills(this.id).subscribe(
      (res) => {
        if (res.status) {
          this.personnelSKills = res.data;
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
    this.router.navigate([`../../${this.id}/add-skill`], { relativeTo: this.route });
  }

  edit() {
    this.router.navigate([`../../${this.id}/edit-skill`], { relativeTo: this.route });
  }
}
