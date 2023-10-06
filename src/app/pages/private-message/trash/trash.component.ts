import {Component, OnInit, ChangeDetectionStrategy} from '@angular/core';

@Component({
  selector: 'skr-trash',
  templateUrl: './trash.component.html',
  styleUrls: ['./trash.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TrashComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
