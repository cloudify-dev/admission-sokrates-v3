import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'skr-test-criteria',
  templateUrl: './test-criteria.component.html',
  styleUrls: ['./test-criteria.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TestCriteriaComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
