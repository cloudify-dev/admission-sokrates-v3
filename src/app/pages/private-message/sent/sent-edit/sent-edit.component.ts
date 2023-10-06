import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'skr-sent-edit',
  templateUrl: './sent-edit.component.html',
  styleUrls: ['./sent-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SentEditComponent implements OnInit {

  starred = false;
  isClicked = false;

  now = new Date();

  constructor() { }

  ngOnInit(): void {
  }

}
