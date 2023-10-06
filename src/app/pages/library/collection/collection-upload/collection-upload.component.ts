import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';

@Component({
  selector: 'skr-collection-upload',
  templateUrl: './collection-upload.component.html',
  styleUrls: ['./collection-upload.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CollectionUploadComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {}
}
