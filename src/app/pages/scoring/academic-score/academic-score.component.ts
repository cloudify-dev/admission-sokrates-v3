import {ChangeDetectionStrategy, Component, OnInit} from '@angular/core';

@Component({
  selector: 'skr-academic-score',
  templateUrl: './academic-score.component.html',
  styleUrls: ['./academic-score.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AcademicScoreComponent implements OnInit {

  constructor() {
  }

  ngOnInit(): void {
  }

}
