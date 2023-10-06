import {ChangeDetectionStrategy, Component, OnInit} from '@angular/core';

@Component({
  selector: 'skr-academic-score-setting',
  templateUrl: './academic-score-setting.component.html',
  styleUrls: ['./academic-score-setting.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AcademicScoreSettingComponent implements OnInit {

  constructor() {
  }

  ngOnInit(): void {
  }

}
