import {ChangeDetectionStrategy, Component, OnInit} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';

@Component({
  selector: 'skr-school-store',
  templateUrl: './school-store.component.html',
  styleUrls: ['./school-store.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SchoolStoreComponent implements OnInit {

  loading = {
    init: false,
  };

  tabs: any[] = [
    {
      title: 'Product',
      route: '/pages/store/school-store/product',
      responsive: true,
    },
    {
      title: 'Cart',
      route: '/pages/store/school-store/cart',
      responsive: true,
    },
  ];

  constructor(
    private translateService: TranslateService,
  ) {
    this.translateService.get('menu.store.school_store.product').subscribe(text => {
      this.tabs[0].title = text;
    });
    this.translateService.get('menu.store.school_store.cart').subscribe(text => {
      this.tabs[1].title = text;
    });
  }

  ngOnInit(): void {
  }
}
