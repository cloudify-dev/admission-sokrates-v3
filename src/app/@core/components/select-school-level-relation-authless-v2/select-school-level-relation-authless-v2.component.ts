import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Input, Output, EventEmitter, OnChanges, SimpleChanges,
} from '@angular/core';
import { code } from '../../data/code';
import { AdmissionService } from '../../api/admission.service';
import { NbToastrService } from '@nebular/theme';
import { timer } from 'rxjs';

@Component({
  selector: 'skr-select-school-level-relation-authless-v2',
  templateUrl: './select-school-level-relation-authless-v2.component.html',
  styleUrls: ['./select-school-level-relation-authless-v2.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectSchoolLevelRelationAuthlessV2Component implements OnInit, OnChanges {

  @Input() schoolLevelId = null;
  @Input() schoolLocationId = null;
  @Input() setTimer = 0;
  @Input() tenantUuid = null;
  @Input() showAllSchool = true;

  @Output() schoolLevelRelationChanged = new EventEmitter();

  subscription = {
    schools: null,
  };

  items = {
    school: null,
    schools: [],
  };

  loading = {
    schools: false,
  };

  constructor(
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
  ) { }

  ngOnInit(): void {
    this.setTimer = +this.setTimer * 1000;

    timer(+this.setTimer).subscribe(() => {
      this.getSchoolLocations();
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.items.schools = [];
    this.items.school = null;

    if (
      changes.schoolLevelId
      || changes.schoolLocationId
    ) {
      this.getSchoolLocations();
    }
  }

  onChangeSchoolLevelAndLocation(item: any): void {
    this.items.school = item;
    this.schoolLevelRelationChanged.emit(item);
  }

  getSchoolLocations(): void {
    if (this.subscription.schools) {
      this.subscription.schools.unsubscribe();
    }
    
    this.loading.schools = true;
    this.subscription.schools =
      this
        .admissionService
        .getAdmissionAuthlessFilteredSchoolLevelAndLocations({
          tenant_uuid: this.tenantUuid,
          showAllSchool: this.showAllSchool,
        })
        .subscribe(res => {
          if (res.status) {
            this.items.schools = res.data;

            if (this.schoolLevelId && this.schoolLocationId) {
              const schoolLocations = [];
              this.items.schools.forEach(school => {
                schoolLocations.push(school);
              });
              this.items.school = schoolLocations.find(school =>
                +school.school_level_id === +this.schoolLevelId
                && +school.school_location_id === +this.schoolLocationId);
            }
          } else {
            this.toastr.danger(res.message, code.error.error);
          }

          this.loading.schools = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.schools = false;
          this.ref.detectChanges();
        });
  }
}
