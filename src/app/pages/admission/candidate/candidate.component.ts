import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'skr-candidate',
  templateUrl: './candidate.component.html',
  styleUrls: ['./candidate.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CandidateComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
