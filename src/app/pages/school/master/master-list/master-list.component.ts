import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormControl} from '@angular/forms';
import {LocalStorageService} from '../../../../@core/utils/local-storage.service';
import {AuthService} from '../../../../@core/api/auth.service';
import {
  PERMISSION_PATHWAY_VIEW, PERMISSION_PERIOD_VIEW,
  PERMISSION_SCHOOL_LEVEL_VIEW, PERMISSION_YEAR_LEVEL_VIEW,
} from '../../../../@core/data/permissions';

@Component({
  selector: 'skr-master-list',
  templateUrl: './master-list.component.html',
  styleUrls: ['./master-list.component.scss'],
})
export class MasterListComponent implements OnInit {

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
    view_school_level: PERMISSION_SCHOOL_LEVEL_VIEW,
    view_year_level: PERMISSION_YEAR_LEVEL_VIEW,
    view_pathway: PERMISSION_PATHWAY_VIEW,
    view_period: PERMISSION_PERIOD_VIEW,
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
        if (res) {
          this.setActiveTab(res);
        } else {
          // defaultActiveTab
          this.setActiveTab('1');
        }

        this.init = false;
        this.ref.detectChanges();
      });
  }

  setActiveTab(tabId) {
    for (const tabId_ of Object.keys(this.activeTab)) {

      this.activeTab[tabId_] = tabId === tabId_;
    }
    this.activeTabId = tabId;
  }

  onChangeTab(event) {
    this.activeTabId = event.tabId;

    this.localStorageService
      .setItem('school-master-tab-active', event.tabId);
  }
}
