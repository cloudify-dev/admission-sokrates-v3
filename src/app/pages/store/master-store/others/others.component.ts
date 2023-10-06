import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'skr-others',
  templateUrl: './others.component.html',
  styleUrls: ['./others.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OthersComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
