import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'skr-format',
  templateUrl: './format.component.html',
  styleUrls: ['./format.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormatComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
