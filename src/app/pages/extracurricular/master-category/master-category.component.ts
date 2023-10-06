import {ChangeDetectionStrategy, Component, OnInit} from '@angular/core';

@Component({
  selector: 'skr-master-category',
  templateUrl: './master-category.component.html',
  styleUrls: ['./master-category.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MasterCategoryComponent implements OnInit {

  constructor() {
  }

  ngOnInit(): void {
  }

}
