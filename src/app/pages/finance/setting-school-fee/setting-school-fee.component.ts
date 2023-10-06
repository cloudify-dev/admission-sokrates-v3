import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef} from '@angular/core';

@Component({
  selector: 'skr-setting-school-fee',
  templateUrl: './setting-school-fee.component.html',
  styleUrls: ['./setting-school-fee.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class SettingSchoolFeeComponent implements OnInit {
  constructor(
  ) { }

  ngOnInit(): void {
  }


}
