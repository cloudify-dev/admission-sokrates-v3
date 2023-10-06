/* eslint-disable */

import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { GraduateService } from '../../../../@core/api/graduate.service';
import { AcademicService } from '../../../../@core/api/academic.service';
import { NbToastrService } from '@nebular/theme';
import {ActivatedRoute, Router} from '@angular/router';

@Component({
  selector: 'skr-criteria-setup-edit',
  templateUrl: './criteria-setup-edit.component.html',
  styleUrls: ['./criteria-setup-edit.component.scss'],
})
export class CriteriaSetupEditComponent implements OnInit {
    criteriaSetupList = {
      'criteria_setup_id': null,
      'school_level_id': null,
      'school_location_id': null,
      'active': false,
      'academic_year': null,
      'graduate_criteria_setup_id': null,
      'pathway_id': null,
      'year_level_id': null,
      'minimum_attendance_percentage_amount': null,
      'maximum_component_subject_failed': null,
      'component_category_id': null,
      'school_level': null,
      'school_location': null,
      'year_level': null,
      'pathway': null,
      'component_name': null,
      'subject_code': null,
      'period_id': null,
      'period_name': null,
      'angkatan': null,
      'statusName': null,
      'average_score': false,
      'statusNameOnBoolean': false,
      'componentList' : [],
    };
    statusName = 'Per Period';
    subjectList = [];
    id = null;
    periodList = [];
    is_component_exist = false;
    componentList = [];
    status_attendance =  false;
    constructor(
        private ref: ChangeDetectorRef,
        private graduateService: GraduateService,
        private academicService: AcademicService,
        private toastr: NbToastrService,
        private router: Router,
        private route: ActivatedRoute,
    ) { }
    ngOnInit(): void {
        this.route.params.subscribe(params => {
        this.id = +params.id;
        this.getCriteriaSetupById(this.id);
      });
    }

    onChangeToggle(item) {
      if (item) {
        this.criteriaSetupList.statusName = 'Per Year';
      } else {
        this.criteriaSetupList.statusName = 'Per Period';
      }
    }
    onChangePeriod(item) {
      this.criteriaSetupList.period_name = item ? item.period_name : null;
    }
    onCheck(item) {
      this.criteriaSetupList.average_score = item;
    }
    onChangeYearLevel(item) {}
    onChangeSubject(item) {}
    getCompetencies() {
      this.graduateService.components(this.criteriaSetupList)
      .subscribe(res => {
        if (res.status === true) {
          this.componentList = res.data;
          if (this.componentList.length > 0) {
            this.is_component_exist = true;
          }
          this.ref.detectChanges();
        } else {
          this.ref.detectChanges();
        }
      }, err => {
          this.ref.detectChanges();
      });
    }
    getCriteriaSetupById(id) {
        this.graduateService.criteriaSetupListById(id)
        .subscribe(res => {
          if (res.status === true) {
            if (res.data.length > 0) {
              this.criteriaSetupList = res.data[0];
              if (res.data.length > 0) {
                this.criteriaSetupList.statusName = res.data[0].period_id === 9999 ? 'Per Year' : 'Per Period';
                this.criteriaSetupList.statusNameOnBoolean = res.data[0].period_id === 9999 ? true : false;
                if (res.data[0].component_name !== null) {
                  const obj = {
                    competency_name: res.data[0].component_name,
                    total_maximum_component: res.data[0].maximum_component_subject_failed,
                  };
                  this.criteriaSetupList.componentList = [obj];
                }
                this.ref.detectChanges();
              }
              this.ref.detectChanges();
              this.getSubject();
              this.getPeriod();
              this.getCompetencies();
            }
            this.ref.detectChanges();
          } else {
            this.ref.detectChanges();
          }
        }, err => {
            this.ref.detectChanges();
        });
    }
    getPeriod() {
      this.academicService.getPeriodGroups()
      .subscribe(res => {
        if (res.status === true) {
          this.periodList = res.data.length > 0 ? res.data[0].periods : [];
          const periodNameTemp = this.periodList.filter(i => {
            return i.period_id === this.criteriaSetupList.period_id;
          });
          if (periodNameTemp.length > 0) {
            this.criteriaSetupList.period_name = periodNameTemp[0].period_name;
          }
          this.ref.detectChanges();
        } else {
          this.ref.detectChanges();
        }
      }, err => {
          this.ref.detectChanges();
      });
    }
    btnCancel() {
      this.router.navigate(['.'], {relativeTo: this.route.parent});
    }
    btnSubmit() {
      this.graduateService.criteriaUpdate(this.criteriaSetupList)
      .subscribe(res => {
        if (res.status === true) {
          this.ref.detectChanges();
          this.toastr.success('Success Update Data', 'Criteria Setup');
        } else {
          this.ref.detectChanges();
        }
      }, err => {
          this.ref.detectChanges();
      });
    }
    getSubject() {
      this.graduateService.subject(this.criteriaSetupList)
      .subscribe(res => {
        if (res.status === true) {
          this.subjectList = res.data;
          this.ref.detectChanges();
        } else {
          this.ref.detectChanges();
        }
      }, err => {
          this.ref.detectChanges();
      });
    }
}

