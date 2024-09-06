import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { AuthService } from '../../../../@core/api/auth.service';
import {
  PERMISSION_ADMISSION_REGISTRATION,
  PERMISSION_ADMISSION_REGISTRATION_SIBLING,
} from '../../../../@core/data/permissions';
import { FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'skr-custom-registration-form-add',
  templateUrl: './custom-registration-form-add.component.html',
  styleUrls: ['./custom-registration-form-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CustomRegistrationFormAddComponent implements OnInit {

  permissions = {
    sibling: PERMISSION_ADMISSION_REGISTRATION_SIBLING,
    registration: PERMISSION_ADMISSION_REGISTRATION,
  };

  constructor(
    public authService: AuthService,
  ) { }

  ngOnInit(): void {
  }

}
