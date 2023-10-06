import { Component, OnInit } from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';

@Component({
  selector: 'skr-period-list',
  templateUrl: './period-list.component.html',
  styleUrls: ['./period-list.component.scss'],
})

export class PeriodListComponent implements OnInit {

  rows = [
    {
      period_id: 1,
      name: 'Ganjil',
      shortname: 'ganjil',
    },
    {
      period_id: 2,
      name: 'Genap',
      shortname: 'genap',
    },
  ];
  isLoading = false;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
  ) { }

  ngOnInit(): void {
  }

  onClickEdit(value) {
    this.router.navigate([`./${value}/edit`], {relativeTo: this.route});
  }

  onClickDelete(value) {
    const periodIdx = this.rows.findIndex(i => {
      return i.period_id === value;
    });

    if (periodIdx !== -1) {
      this.rows.splice(periodIdx, 1);
    }
  }

}
