import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'skr-test-score',
  templateUrl: './test-score.component.html',
  styleUrls: ['./test-score.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TestScoreComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
