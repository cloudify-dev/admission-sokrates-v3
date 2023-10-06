import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'skr-inbox-edit',
  templateUrl: './inbox-edit.component.html',
  styleUrls: ['./inbox-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InboxEditComponent implements OnInit {

  starred = false;
  isClicked = false;

  now = new Date();

  constructor() { }

  ngOnInit(): void {
  }
}
