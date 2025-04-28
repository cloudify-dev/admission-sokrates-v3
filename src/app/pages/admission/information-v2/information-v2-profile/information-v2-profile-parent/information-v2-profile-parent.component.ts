import {Component, OnInit, ChangeDetectionStrategy, Input} from '@angular/core';
import {PERMISSION_ADMISSION_PROFILE_EDIT} from '../../../../../@core/data/permissions';
import {AuthService} from '../../../../../@core/api/auth.service';

@Component({
  selector: 'skr-information-v2-profile-parent',
  templateUrl: './information-v2-profile-parent.component.html',
  styleUrls: ['./information-v2-profile-parent.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InformationV2ProfileParentComponent implements OnInit {

  @Input()
  candidate = null;

  @Input()
  status =  null;

  @Input()
  parents = {
    father: null,
    mother: null,
    guardian: null,
  };

  permissions = {
    edit: PERMISSION_ADMISSION_PROFILE_EDIT,
  };

  constructor(
    public authService: AuthService,
  ) { }

  ngOnInit(): void {
  }
}
