import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import {CkeditorService} from '../../../@core/utils/ckeditor.service';

@Component({
  selector: 'skr-support',
  templateUrl: './support.component.html',
  styleUrls: ['./support.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SupportComponent implements OnInit {

  constructor(
    public ckeditorService: CkeditorService,
  ) { }

  ngOnInit(): void {
  }

}
