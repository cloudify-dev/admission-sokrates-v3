import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'skr-master-registration',
  templateUrl: './master-registration.component.html',
  styleUrls: ['./master-registration.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MasterRegistrationComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
