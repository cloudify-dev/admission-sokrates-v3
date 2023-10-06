import {Component, OnInit, ChangeDetectionStrategy} from '@angular/core';

@Component({
  selector: 'skr-inbox',
  templateUrl: './inbox.component.html',
  styleUrls: ['./inbox.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InboxComponent implements OnInit {

  constructor(
  ) { }

  ngOnInit(): void {
  }


}
