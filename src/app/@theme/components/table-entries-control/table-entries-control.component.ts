import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'skr-table-entries-control',
  templateUrl: './table-entries-control.component.html',
  styleUrls: ['./table-entries-control.component.scss'],
})
export class TableEntriesControlComponent implements OnInit {


  @Input()
  itemsPerPage: number;
  @Input()
  total = 0;
  @Output()
  itemsPerPageChange = new EventEmitter<number>();

  constructor() { }

  ngOnInit(): void {
  }


  onChangePage(event) {
    this.itemsPerPageChange.emit(this.itemsPerPage);
  }

}
