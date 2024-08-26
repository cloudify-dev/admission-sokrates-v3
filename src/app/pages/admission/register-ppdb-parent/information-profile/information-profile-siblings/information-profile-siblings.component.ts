import {Component, OnInit, ChangeDetectionStrategy, Input} from '@angular/core';
import {PERMISSION_ADMISSION_PROFILE_EDIT} from '../../../../../@core/data/permissions';
import {AuthService} from '../../../../../@core/api/auth.service';

@Component({
  selector: 'skr-information-profile-siblings',
  templateUrl: './information-profile-siblings.component.html',
  styleUrls: ['./information-profile-siblings.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InformationProfileSiblingsComponent implements OnInit {

  @Input()
  candidate = null;

  @Input()
  status =  null;

  @Input()
  siblings = [];

  permissions = {
    edit: PERMISSION_ADMISSION_PROFILE_EDIT,
  };

  constructor(
    public authService: AuthService,
  ) { }

  ngOnInit(): void {
  }

}
