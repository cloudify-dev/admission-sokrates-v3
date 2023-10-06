import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import {CkeditorService} from '../../../@core/utils/ckeditor.service';

@Component({
  selector: 'skr-compose',
  templateUrl: './compose.component.html',
  styleUrls: ['./compose.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ComposeComponent implements OnInit {

  constructor(
    public ckeditorService: CkeditorService,
  ) { }

  ngOnInit(): void {
  }

}
