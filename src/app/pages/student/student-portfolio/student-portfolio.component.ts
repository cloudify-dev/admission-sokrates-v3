import {ChangeDetectionStrategy, Component, OnInit} from '@angular/core';

@Component({
  selector: 'skr-student-portfolio',
  templateUrl: './student-portfolio.component.html',
  styleUrls: ['./student-portfolio.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentPortfolioComponent implements OnInit {

  constructor() {
  }

  ngOnInit(): void {
  }

}
