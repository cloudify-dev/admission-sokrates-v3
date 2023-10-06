import {ChangeDetectionStrategy, Component, Input, OnInit} from '@angular/core';

@Component({
  selector: 'skr-alert-introduce-sokrates-next',
  templateUrl: './alert-introduce-sokrates-next.component.html',
  styleUrls: ['./alert-introduce-sokrates-next.component.scss'],
})
export class AlertIntroduceSokratesNextComponent implements OnInit {

  closed = false;

  @Input()
  menu = null;

  @Input()
  url = null;

  constructor() {
  }

  ngOnInit(): void {
  }

}
