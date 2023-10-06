import {ChangeDetectionStrategy, Component, OnInit} from '@angular/core';

@Component({
  selector: 'skr-master-coach',
  templateUrl: './master-coach.component.html',
  styleUrls: ['./master-coach.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MasterCoachComponent implements OnInit {

  constructor() {
  }

  ngOnInit(): void {
  }

}
