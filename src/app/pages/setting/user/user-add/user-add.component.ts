import {ChangeDetectionStrategy, Component, OnInit} from '@angular/core';

@Component({
  selector: 'skr-user-add',
  templateUrl: './user-add.component.html',
  styleUrls: ['./user-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserAddComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
