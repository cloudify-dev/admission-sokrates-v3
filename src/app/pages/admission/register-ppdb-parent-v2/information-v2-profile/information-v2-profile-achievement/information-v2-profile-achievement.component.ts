import {Component, OnInit, ChangeDetectionStrategy, Input} from '@angular/core';
import {PERMISSION_ADMISSION_PROFILE_EDIT} from '../../../../../@core/data/permissions';
import {AuthService} from '../../../../../@core/api/auth.service';

@Component({
  selector: 'skr-information-v2-profile-achievement',
  templateUrl: './information-v2-profile-achievement.component.html',
  styleUrls: ['./information-v2-profile-achievement.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InformationV2ProfileAchievementComponent implements OnInit {

  @Input()
  candidate =  null;

  @Input()
  status =  null;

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
