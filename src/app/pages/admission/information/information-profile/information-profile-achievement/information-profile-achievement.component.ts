import { Component, OnInit, ChangeDetectionStrategy, Input } from '@angular/core';
import { PERMISSION_ADMISSION_PROFILE_EDIT } from '../../../../../@core/data/permissions';
import { AuthService } from '../../../../../@core/api/auth.service';

@Component({
  selector: 'skr-information-profile-achievement',
  templateUrl: './information-profile-achievement.component.html',
  styleUrls: ['./information-profile-achievement.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InformationProfileAchievementComponent implements OnInit {

  @Input()
  candidate = null;

  @Input()
  status = null;

  @Input()
  achievements = [];

  @Input()
  scholarships = [];

  permissions = {
    edit: PERMISSION_ADMISSION_PROFILE_EDIT,
  };

  constructor(
    public authService: AuthService,
  ) { }

  ngOnInit(): void {
  }

}
