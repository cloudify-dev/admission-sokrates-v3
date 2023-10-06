/* eslint-disable */

import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { GraduateService } from '../../../../@core/api/graduate.service';
import { AcademicService } from '../../../../@core/api/academic.service';
import { NbToastrService } from '@nebular/theme';
import {ActivatedRoute, Router} from '@angular/router';

@Component({
  selector: 'skr-criteria-setup-add',
  templateUrl: './criteria-setup-add.component.html',
  styleUrls: ['./criteria-setup-add.component.scss'],
})
export class CriteriaSetupAddComponent implements OnInit {
    input = {
        academic_year: null,
        period_id: 9999,
        school_level_id: null,
        school_location_id: null,
        school_level_relation_id: null,
        year_level_id: null,
        pathway_id: null,
        angkatan: null,
        subject_code: null,
        status: false,
        statusName: 'Per Period',
        period_criteria: 9999,
        average_score: false,
        status_attendance: false,
        attendance_percentage: 0,
        subject_id: null,
        is_component_exist: false,
        component: [],
      };
      subjectList = [];
      periodList = [];
      componentList = [];
      constructor(
        private ref: ChangeDetectorRef,
        private graduateService: GraduateService,
        private academicService: AcademicService,
        private toastr: NbToastrService,
        private router: Router,
        private route: ActivatedRoute,
      ) { }
      ngOnInit(): void {}
      onCheckAttendance(item) {
        this.input.status_attendance = item;
      }
      onChangeAcademicYear(item) {
        this.input.academic_year = item ? item.academic_year : null;
        this.input.period_id = item ? item.period_id : null;
      }
      onChangeSchoolLevelAndLocation(item) {
        this.input.school_level_id = item ? item.school_level_id : null;
        this.input.school_location_id = item ? item.school_location_id : null;
      }
      onChangeYearLevel(item) {
        this.input.school_level_relation_id = item ? item.school_level_relation_id : null;
        this.input.year_level_id = item ? item.year_level_id : null;
        this.input.pathway_id = item ? item.pathway_id : null;
        this.getSubject();
        this.getPeriod();
      }
      onChangeSubject(item) {
        this.input.subject_id = item ? item.subject_id : null;
        if (this.input.subject_id) {
          this.getCompetencies();
        }
      }
      onChangePeriod(item) {
        this.input.period_id = this.input.statusName === 'Per Period' ? item.period_id : 9999;
      }
      getSubject() {
        this.graduateService.subject(this.input)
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
      onChangeToggle(item) {
        if (item) {
          this.input.statusName = 'Per Year';
        } else {
          this.input.statusName = 'Per Period';
        }
      }
      getPeriod() {
        this.academicService.getPeriodGroups()
        .subscribe(res => {
          if (res.status === true) {
            this.periodList = res.data.length > 0 ? res.data[0].periods : [];
            this.ref.detectChanges();
          } else {
            this.ref.detectChanges();
          }
        }, err => {
            this.ref.detectChanges();
        });
      }
      getCompetencies() {
        this.graduateService.components(this.input)
        .subscribe(res => {
          if (res.status === true) {
            this.componentList = res.data;
            if (this.componentList.length > 0) {
              this.input.is_component_exist = true;
            }
            this.ref.detectChanges();
          } else {
            this.ref.detectChanges();
          }
        }, err => {
            this.ref.detectChanges();
        });
      }
      onCheck(item) {
        this.input.average_score = item;
      }
      btnCancel() {
        this.router.navigate([`../`], {relativeTo: this.route});
      }
      btnSubmit() {
        this.input.component = this.componentList;
        this.graduateService.createV2(this.input)
        .subscribe(res => {
          if (res.status === true) {
            this.ref.detectChanges();
            this.toastr.success('Success Add New Data', 'Criteria Setup');
            this.btnCancel();
          } else {
            this.ref.detectChanges();
          }
        }, err => {
            this.ref.detectChanges();
        });
      }
}
