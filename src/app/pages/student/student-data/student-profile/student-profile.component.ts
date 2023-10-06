import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {StudentDataService} from '../../../../@core/api/student-data.service';
import {LocalStorageService} from '../../../../@core/utils/local-storage.service';

@Component({
  selector: 'skr-student-profile',
  templateUrl: './student-profile.component.html',
  styleUrls: ['./student-profile.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentProfileComponent implements OnInit {

  activeTab = {
    '1': false,
    '2': false,
    '3': false,
    '4': false,
    '5': false,
    '6': false,
  };

  error = null;
  student: any;
  id: number;
  loading = false;

  constructor(
    private ref: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
    private localStorageService: LocalStorageService,
    private studentDataService: StudentDataService,
  ) {
  }

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.getStudent();

  }

  getStudent() {
    this.loading = true;
    this.studentDataService.getStudentProfile(this.id)
      .subscribe(res => {
        if (res.status) {
          this.student = res.data;
          this.localStorageService
            .getItem('student-profile-tab-active')
            .subscribe(res2 => {
              if (res2) {
                this.setActiveTab(res);
              } else {
                // defaultActiveTab
                this.setActiveTab('1');
              }

              this.loading = false;
              this.ref.detectChanges();
            });

        } else {
          this.loading = false;
          this.error = res.message;
          this.ref.detectChanges();
        }
      }, error => {
        this.loading = false;
      });
  }


  setActiveTab(tabId) {
    for (const tabId_ of Object.keys(this.activeTab)) {
      this.activeTab[tabId_] = tabId === tabId_;
    }
  }

  onChangeTab(event) {
    this.setActiveTab( event.tabId);

    this.localStorageService
      .setItem('student-profile-tab-active', event.tabId);
  }
}
