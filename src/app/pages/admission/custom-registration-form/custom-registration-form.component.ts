import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'skr-custom-registration-form',
  templateUrl: './custom-registration-form.component.html',
  styleUrls: ['./custom-registration-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CustomRegistrationFormComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
