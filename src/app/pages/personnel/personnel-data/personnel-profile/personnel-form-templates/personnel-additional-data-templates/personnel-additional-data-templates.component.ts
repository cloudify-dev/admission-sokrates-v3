import { ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PersonnelService } from '../../../../../../@core/api/personnel.service';
import { PersonnelModel } from '../../../../../../@core/data/personnel';
import { PersonnelAchievementModel } from '../../../../../../@core/data/personnel-achievement';
import { AuthService } from '../../../../../../@core/api/auth.service';

@Component({
  selector: 'skr-personnel-additional-data-templates',
  templateUrl: './personnel-additional-data-templates.component.html',
  styleUrls: ['./personnel-additional-data-templates.component.scss'],
})
export class PersonnelAdditionalDataTemplatesComponent implements OnInit {
  error = null;
  loading = false;
  id: number;

  @Input() staff: PersonnelModel;

  additionalData = null;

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
      this.getAdditionalData();
    });
  }

  getAdditionalData() {
    this.personnelService.getAdditionalData(this.id).subscribe(
      (res) => {
        if (res.status) {
          this.additionalData = res.data;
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
    this.router.navigate([`../../${this.id}/add-additional-data`], { relativeTo: this.route });
  }

  edit() {
    this.router.navigate([`../../${this.id}/edit-additional-data`], { relativeTo: this.route });
  }
}
