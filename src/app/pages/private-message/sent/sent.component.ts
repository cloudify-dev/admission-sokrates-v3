import {Component, OnInit, ChangeDetectionStrategy} from '@angular/core';

@Component({
  selector: 'skr-sent',
  templateUrl: './sent.component.html',
  styleUrls: ['./sent.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SentComponent implements OnInit {


  constructor() { }

  ngOnInit(): void {
  }

}
