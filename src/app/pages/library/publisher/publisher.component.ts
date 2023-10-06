import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';

@Component({
  selector: 'skr-publisher',
  templateUrl: './publisher.component.html',
  styleUrls: ['./publisher.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PublisherComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {}
}
