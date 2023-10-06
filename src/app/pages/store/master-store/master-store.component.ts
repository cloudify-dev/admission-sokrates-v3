import {ChangeDetectionStrategy, Component, OnInit} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';

@Component({
  selector: 'skr-master-store',
  templateUrl: './master-store.component.html',
  styleUrls: ['./master-store.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MasterStoreComponent implements OnInit {

  tabs: any[] = [
    {
      title: 'Book',
      route: '/pages/store/master-store/book',
      responsive: true,
    },
    {
      title: 'Uniform',
      route: '/pages/store/master-store/uniform',
      responsive: true,
    },
    {
      title: 'Stationery',
      route: '/pages/store/master-store/stationery',
      responsive: true,
    },
    {
      title: 'Others',
      route: '/pages/store/master-store/others',
      responsive: true,
    },
  ];

  constructor(
    private translateService: TranslateService,
  ) {
    this.translateService.get('other.store.master_store.book.book').subscribe(text => {
      this.tabs[0].title = text;
    });
    this.translateService.get('other.store.master_store.uniform.uniform').subscribe(text => {
      this.tabs[1].title = text;
    });
    this.translateService.get('other.store.master_store.stationery.stationery').subscribe(text => {
      this.tabs[2].title = text;
    });
    this.translateService.get('other.store.master_store.other_product.other').subscribe(text => {
      this.tabs[3].title = text;
    });
  }

  ngOnInit(): void {
  }
}
