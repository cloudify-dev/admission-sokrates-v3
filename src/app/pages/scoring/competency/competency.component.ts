import {ChangeDetectionStrategy, Component, OnInit} from '@angular/core';

@Component({
  selector: 'skr-competency',
  templateUrl: './competency.component.html',
  styleUrls: ['./competency.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CompetencyComponent implements OnInit {

  constructor() {
  }

  ngOnInit(): void {
  }

}
