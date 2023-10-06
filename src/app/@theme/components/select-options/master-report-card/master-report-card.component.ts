import { Component, EventEmitter, Injector, Input, OnChanges, OnInit, Output } from '@angular/core';

@Component({
  selector: 'skr-master-report-card-select-options',
  templateUrl: './master-report-card.component.html',
  styleUrls: ['./master-report-card.component.scss'],
})
export class MasterReportCardSelectOptionsComponent implements OnInit {

  @Input()
  placeholder = 'Select Report Card';

  @Input()
  shape = 'Rectangle';

  @Input()
  size = 'small';

  ngOnInit() {

  }
}
