import {MasterPredicateModel} from '../../../../@core/data/master-predicate';
import {ScoringService} from '../../../../@core/api/scoring.service';
import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../../../@core/data/code';

@Component({
  selector: 'skr-master-predicate-list',
  templateUrl: './master-predicate-list.component.html',
  styleUrls: ['./master-predicate-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MasterPredicateListComponent implements OnInit {

  items: Array<MasterPredicateModel> = [];
  error = null;
  loading = {
    items: false,
    button_delete: {},
  };
  paramForm: FormGroup;


  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
    private scoringService: ScoringService,
  ) {
    this.paramForm = new FormGroup({
      academic_year: new FormControl(null),
      period_id: new FormControl(null),
      angkatan: new FormControl(null),
      school_location_id: new FormControl(null),
      school_level_id: new FormControl(null),
      year_level_id: new FormControl(null),
      pathway_id: new FormControl(null),
      subject_id: new FormControl(null),
      competency_name: new FormControl(null),
    });
  }

  ngOnInit() {

  }

  getPredicates(): void {
    if (!this.paramForm.controls['subject_id'].value) {
      this.items = [];
      return;
    }

    this.loading.items = true;

    this.scoringService
      .masterPredicateDetail({
        subject_id: this.paramForm.controls['subject_id'].value,
        competency_name: this.paramForm.controls['competency_name'].value,
      })
      .subscribe(response => {
        if (response.status) {
          this.items = response.data;
        } else {
          this.error = response.message;
          this.toastr.danger(response.message, code.error.error);
        }
        this.loading.items = false;
        this.ref.detectChanges();
      }, error => {
        this.loading.items = false;
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
      });
  }

  onClickEdit(subjectId, componentCategoryId) {
    this.router.navigate([`../${subjectId}/${componentCategoryId}/edit`], {relativeTo: this.route});
  }

  onChangeAcademicYear(item) {
    this.paramForm.controls['academic_year'].setValue(item ? item.academic_year : null);
    this.paramForm.controls['period_id'].setValue(item ? item.period_id : null);
    this.paramForm.controls['angkatan'].setValue(item ? item.angkatan : null);

    this.paramForm.controls['school_location_id'].setValue(null);
    this.paramForm.controls['school_level_id'].setValue(null);
    this.paramForm.controls['year_level_id'].setValue(null);
    this.paramForm.controls['pathway_id'].setValue(null);
    this.paramForm.controls['subject_id'].setValue(null);
    this.paramForm.controls['competency_name'].setValue(null);

    this.getPredicates();
  }

  onChangeSchoolLevelAndLocation(item) {
    this.paramForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);
    this.paramForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);

    this.paramForm.controls['year_level_id'].setValue(null);
    this.paramForm.controls['pathway_id'].setValue(null);
    this.paramForm.controls['subject_id'].setValue(null);
    this.paramForm.controls['competency_name'].setValue(null);

    this.getPredicates();
  }

  onChangeYearLevel(item) {
    this.paramForm.controls['year_level_id'].setValue(item ? item.year_level_id : null);
    this.paramForm.controls['pathway_id'].setValue(item ? item.pathway_id : null);

    this.paramForm.controls['subject_id'].setValue(null);
    this.paramForm.controls['competency_name'].setValue(null);

    this.getPredicates();
  }

  onChangeSubject(item) {
    this.paramForm.controls['subject_id'].setValue(item ? item.subject_id : null);

    this.paramForm.controls['competency_name'].setValue(null);

    this.getPredicates();
  }

  onChangeCompetency(item) {
    this.paramForm.controls['competency_name'].setValue(item || null);
    this.getPredicates();
  }

  onClickDelete(idx, subjectId, competencyName) {
    if (this.loading.button_delete[idx]) {
      return;
    }

    this.loading.button_delete[idx] = true;
    this.ref.detectChanges();

    this.scoringService
      .masterPredicateDelete(subjectId, competencyName)
      .subscribe(response => {
        if (response.status) {
          this.toastr.success('Delete Data Success', code.success.success);
          this.getPredicates();
        } else {
          this.error = response.message;
          this.toastr.danger(response.message, code.error.error);
        }
        this.loading.button_delete[idx] = false;
        this.ref.detectChanges();
      }, error => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.button_delete[idx] = false;
        this.ref.detectChanges();
      });
  }


}
