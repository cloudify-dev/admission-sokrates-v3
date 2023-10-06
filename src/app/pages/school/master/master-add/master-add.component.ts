import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {LocalStorageService} from '../../../../@core/utils/local-storage.service';
import {AuthService} from '../../../../@core/api/auth.service';
import {
  PERMISSION_PATHWAY_ADD,
  PERMISSION_PERIOD_ADD,
  PERMISSION_SCHOOL_LEVEL_ADD,
  PERMISSION_YEAR_LEVEL_ADD,
} from '../../../../@core/data/permissions';

@Component({
  selector: 'skr-master-add',
  templateUrl: './master-add.component.html',
  styleUrls: ['./master-add.component.scss'],
})
export class MasterAddComponent implements OnInit {

  init = true;
  activeTabId = null;
  activeTab = {
    '1': false,
    '2': false,
    '3': false,
    '4': false,
    '5': false,
  };

  permission = {
    view_school_level: PERMISSION_SCHOOL_LEVEL_ADD,
    view_year_level: PERMISSION_YEAR_LEVEL_ADD,
    view_pathway: PERMISSION_PATHWAY_ADD,
    view_period: PERMISSION_PERIOD_ADD,
  };

  constructor(
    private localStorageService: LocalStorageService,
    private ref: ChangeDetectorRef,
    public authService: AuthService,
  ) {
  }

  ngOnInit(): void {
    this.localStorageService
      .getItem('school-master-tab-active')
      .subscribe(res => {
        res ? this.setActiveTab(res) : this.setActiveTab('1');
        this.init = false;
        this.ref.detectChanges();
      });
  }

  setActiveTab(tabId) {
    for (const tabId_ of Object.keys(this.activeTab)) {

      this.activeTab[tabId_] = +tabId === +tabId_;
    }
    this.activeTabId = tabId;
    this.onChangeTab({
      tabId,
    });
  }

  onChangeTab(event) {
    this.activeTabId = event.tabId;

    this.localStorageService
      .setItem('school-master-tab-active', event.tabId);
  }

}
