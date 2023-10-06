import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'skr-learning-journey',
  templateUrl: './learning-journey.component.html',
  styleUrls: ['./learning-journey.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LearningJourneyComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
