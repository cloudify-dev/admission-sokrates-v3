import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'skr-trash-edit',
  templateUrl: './trash-edit.component.html',
  styleUrls: ['./trash-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TrashEditComponent implements OnInit {

  starred = false;
  isClicked = false;

  now = new Date();

  constructor() { }

  ngOnInit(): void {
  }

}
