import {ChangeDetectionStrategy, Component, OnInit} from '@angular/core';

@Component({
  selector: 'skr-scoring',
  templateUrl: './scoring.component.html',
  styleUrls: ['./scoring.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ScoringComponent implements OnInit {

  constructor() {
  }

  ngOnInit(): void {
  }

}
