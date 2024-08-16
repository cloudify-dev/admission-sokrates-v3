import {Component, OnInit, ChangeDetectionStrategy, Input} from '@angular/core';
import {PERMISSION_ADMISSION_PROFILE_EDIT} from '../../../../../@core/data/permissions';
import {AuthService} from '../../../../../@core/api/auth.service';

@Component({
  selector: 'skr-information-profile-student',
  templateUrl: './information-profile-student.component.html',
  styleUrls: ['./information-profile-student.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InformationProfileStudentComponent implements OnInit {

  @Input()
  candidate =  null;

  @Input()
  status =  null;

  profile = null;

  permissions = {
    edit: PERMISSION_ADMISSION_PROFILE_EDIT,
  };

  constructor(
    public authService: AuthService,
  ) { }

  ngOnInit(): void {
  }

}
