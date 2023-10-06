import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { GraduateService } from '../../../../@core/api/graduate.service';
import { AcademicService } from '../../../../@core/api/academic.service';
import { NbToastrService } from '@nebular/theme';
import {ActivatedRoute, Router} from '@angular/router';

@Component({
  selector: 'skr-criteria-setup-vew',
  templateUrl: './criteria-setup-view.component.html',
  styleUrls: ['./criteria-setup-view.component.scss'],
})
export class CriteriaSetupViewComponent implements OnInit {

    input = {
      academic_year: null,
      period_id: null,
      angkatan: null,
      school_level_id: null,
      school_location_id: null,
    };
    criteriaSetupList = [];
    constructor(
      private ref: ChangeDetectorRef,
      private graduateService: GraduateService,
      private academicService: AcademicService,
      private toastr: NbToastrService,
      private router: Router,
      private route: ActivatedRoute,
    ) { }

    ngOnInit(): void {}

    onChangeAcademicYear(item) {
      this.input.academic_year = item ? item.academic_year : null;
      this.input.period_id = item ? item.period_id : null;
    }

    onChangeSchoolLevelAndLocation(item) {
      this.input.school_level_id = item ? item.school_level_id : null;
      this.input.school_location_id = item ? item.school_location_id : null;

      if (this.input.school_location_id) {
        this.list();
      }
    }

    list() {
      this.graduateService.criteriaSetupList(this.input)
        .subscribe(res => {
          if (res.status === true) {
            this.criteriaSetupList = res.data;
            this.ref.detectChanges();
          } else {
            this.ref.detectChanges();
          }
        }, err => {
            this.ref.detectChanges();
        });
    }

    add() {
      this.router.navigate(['../', 'add'], {relativeTo: this.route});
    }

    update(item) {
      this.router.navigate(['../', 'edit', item.criteria_setup_id], {relativeTo: this.route});
    }

    delete(item) {
        this.graduateService.criteriaDelete(item).subscribe(res => {
            if (res.status) {
                this.toastr.success('Delete data succeed', 'Success');
                this.list();
                this.ref.detectChanges();
            }
        }, err => {
            this.toastr.danger('Internal Server Error');
        });
    }

    view(id) {

    }
}
