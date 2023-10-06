import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'skr-batch',
  templateUrl: './batch.component.html',
  styleUrls: ['./batch.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BatchComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
