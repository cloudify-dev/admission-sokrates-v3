import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'skr-setting-rule',
  templateUrl: './setting-rule.component.html',
  styleUrls: ['./setting-rule.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SettingRuleComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
