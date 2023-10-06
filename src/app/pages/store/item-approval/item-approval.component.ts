import {ChangeDetectionStrategy, Component, OnInit} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';

@Component({
  selector: 'skr-item-approval',
  templateUrl: './item-approval.component.html',
  styleUrls: ['./item-approval.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ItemApprovalComponent implements OnInit {

  tabs: any[] = [
    {
      title: 'Book',
      route: '/pages/store/item-approval/book',
      responsive: true,
    },
    {
      title: 'Uniform',
      route: '/pages/store/item-approval/uniform',
      responsive: true,
    },
    {
      title: 'Stationery',
      route: '/pages/store/item-approval/stationery',
      responsive: true,
    },
    {
      title: 'Others',
      route: '/pages/store/item-approval/others',
      responsive: true,
    },
  ];

  constructor(
    private translateService: TranslateService,
  ) {
    this.translateService.get('menu.store.master_store.book.book').subscribe(text => {
      this.tabs[0].title = text;
    });
    this.translateService.get('menu.store.master_store.uniform.uniform').subscribe(text => {
      this.tabs[1].title = text;
    });
    this.translateService.get('menu.store.master_store.stationery.stationery').subscribe(text => {
      this.tabs[2].title = text;
    });
    this.translateService.get('menu.store.master_store.others.others').subscribe(text => {
      this.tabs[3].title = text;
    });
    // console.log(this.tabs);
  }

  ngOnInit(): void {
  }
}
