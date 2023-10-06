import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import { ScoringService } from '../../../../@core/api/scoring.service';
import { NbToastrService } from '@nebular/theme';
import { code } from '../../../../@core/data/code';
import swal from 'sweetalert2';

@Component({
  selector: 'skr-competency-mapping',
  templateUrl: './competency-mapping.component.html',
  styleUrls: ['./competency-mapping.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CompetencyMappingComponent implements OnInit {

  form: FormGroup;

  loading = {
    competencies: false,
    save_mappings: false,
    get_mappings: false,
    delete_mapping: false,
  };

  subscription = {
    competencies: null,
    save_mappings: null,
    get_mappings: null,
    delete_mapping: null,
  };

  competencies = [];
  levels = [];

  checkbox = {
    levels: {},
  };

  constructor(
    private scoringService: ScoringService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
  ) {
    this.form = new FormGroup({
      academic_year: new FormControl(null, Validators.required),
      period_id: new FormControl(null, Validators.required),
      school_location_id: new FormControl(null, Validators.required),
      school_level_id: new FormControl(null, Validators.required),
      year_level_id: new FormControl(null, Validators.required),
      pathway_id: new FormControl(null, Validators.required),
      subject_id: new FormControl(null, Validators.required),
      //
      mapped_competency: new FormArray([]),
    });
  }

  ngOnInit() {
  }

  onChangeAcademicYear(item) {
    this.form.controls['academic_year'].markAsTouched();
    this.form.controls['academic_year'].setValue(item ? item.academic_year : null);

    this.form.controls['period_id'].setValue(item ? item.period_id : null);

    this.form.controls['school_level_id'].setValue(null);
    this.form.controls['school_location_id'].setValue(null);
    this.form.controls['year_level_id'].setValue(null);
    this.form.controls['pathway_id'].setValue(null);
    this.form.controls['subject_id'].setValue(null);
    this.getMappedCompetency().clear();
  }

  onChangeSchoolLevelAndLocation(item) {
    this.form.controls['school_location_id'].setValue(item ? item.school_location_id : null);
    this.form.controls['school_level_id'].setValue(item ? item.school_level_id : null);
    this.form.controls['year_level_id'].setValue(null);
    this.form.controls['pathway_id'].setValue(null);
    this.form.controls['subject_id'].setValue(null);
    this.getMappedCompetency().clear();
  }

  onChangeYearLevel(item) {
    this.form.controls['year_level_id'].setValue(item ? item.year_level_id : null);
    this.form.controls['pathway_id'].setValue(item ? item.pathway_id : null);
    this.form.controls['subject_id'].setValue(null);
    this.getMappedCompetency().clear();
  }

  onChangeSubject(item) {
    this.form.controls['subject_id'].setValue(item ? item.subject_id : null);

    this.getMappedCompetency().clear();
    this.getCompetencies();
  }

  onChangeCompetency(item, levelIdx) {
    this.getNewMappedCompetencyByLevelIdx(levelIdx).controls['competency_id'].setValue(item ? item.competency_id : null);
    this.getNewMappedCompetencyByLevelIdx(levelIdx).controls['competency_name'].setValue(item ? item.competency_name : null);
    this.getNewMappedCompetencyByLevelIdx(levelIdx).controls['competency_level'].setValue(item ? item.competency_level : null);

    this.getNewMappedCompetencyByLevelIdx(levelIdx).controls['competency_id'].markAsTouched();
    this.getNewMappedCompetencyByLevelIdx(levelIdx).controls['competency_name'].markAsTouched();
    this.getNewMappedCompetencyByLevelIdx(levelIdx).controls['competency_level'].markAsTouched();

    this.getNewMappedCompetencyByLevelIdx(levelIdx).controls['child_level'].setValue(null);
    this.getExistedMappedCompetenciesByLevelIdx(levelIdx).clear();
  }

  onChangeLevel(item, levelIdx) {
    this.getNewMappedCompetencyByLevelIdx(levelIdx).controls['child_level'].setValue(item ? item.level : null);

    this.getNewMappedCompetencyByLevelIdx(levelIdx).controls['child_level'].markAsTouched();

    this.getExistedMappedCompetenciesByLevelIdx(levelIdx).clear();
    if (item) {
      this.getCompetenciesMapping(levelIdx);
    }
  }

  getCompetencies() {
    if (this.form.invalid) {
      return;
    }

    if (this.subscription.competencies) {
      this.subscription.competencies.unsubscribe();
    }

    this.competencies = [];
    this.loading.competencies = true;

    this.ref.markForCheck();

    this.scoringService.competencyTable({
      subject_id: this.form.controls['subject_id'].value,
    })
      .subscribe(res => {
        if (res.status) {
          this.competencies = res.data.competency;
          this.levels = [];
          this.getMappedCompetency().clear();
          for (let level = 1; level <= this.competencies.length; level++) {
            this.levels.push({
              name: `Level ${level}`,
              level,
            });
            this.getMappedCompetency().push(new FormGroup({
              new_mapped_competency: new FormGroup({
                competency_id: new FormControl(null),
                competency_name: new FormControl(null),
                competency_level: new FormControl(null),
                child_id: new FormControl(null),
                child_level: new FormControl(null),
                child_name: new FormControl(null),
              }),
              existed_mapped_competencies: new FormArray([]),
            }));
          }
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.competencies = false;
        this.ref.markForCheck();
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.competencies = false;
        this.ref.markForCheck();
      });
  }

  getCompetenciesByLevelIdx(levelIdx) {
    return this.competencies[levelIdx];
  }

  getCompetenciesByChildLevel(levelIdx) {
    const childLevel = this.getNewChildCompetencyByLevelIdx(levelIdx).value;
    return this.competencies[(childLevel - 1)];
  }

  getMappedCompetency() {
    return <FormArray>this.form.controls['mapped_competency'];
  }

  getMappedCompetencyByLevelIdx(levelIdx) {
    return <FormGroup>this.getMappedCompetency().controls[`${levelIdx}`];
  }

  getNewMappedCompetencyByLevelIdx(levelIdx) {
    return <FormArray>this.getMappedCompetencyByLevelIdx(levelIdx).controls['new_mapped_competency'];
  }

  getExistedMappedCompetenciesByLevelIdx(levelIdx) {
    return <FormArray>this.getMappedCompetencyByLevelIdx(levelIdx).controls['existed_mapped_competencies'];
  }

  getNewChildCompetencyByLevelIdx(levelIdx) {
    return <FormControl>this.getNewMappedCompetencyByLevelIdx(levelIdx).controls['child_level'];
  }

  toggle(checked: boolean, level) {
    this.checkbox[level] = checked;
  }

  onAddMappedCompetency(childIdx, levelIdx) {
    const child = this.getCompetenciesByChildLevel(levelIdx);
    this.getNewMappedCompetencyByLevelIdx(levelIdx).controls['child_id'].setValue(child[childIdx].competency_id);
    this.getNewMappedCompetencyByLevelIdx(levelIdx).controls['child_name'].setValue(child[childIdx].competency_name);

    // logic add competency
    const existedMappedCompetencies = this.getExistedMappedCompetenciesByLevelIdx(levelIdx).value;
    const index = existedMappedCompetencies.findIndex(item =>
      item.parent_id === child[childIdx].competency_id
      && item.competency_name === child[childIdx].competency_name);

    if (index === -1) {
      this.saveMappingCompetency(levelIdx);
    } else {
      swal.fire({
        text: 'Mapping Already Exists!',
        icon: 'warning',
        confirmButtonColor: '#3085d6',
        confirmButtonText: 'OK',
      });
    }
  }

  getCompetenciesMapping(levelIdx): void {
    if (this.subscription.get_mappings) {
      this.subscription.get_mappings.unsubscribe();
    }
    this.getExistedMappedCompetenciesByLevelIdx(levelIdx).clear();
    this.loading.get_mappings = true;
    this.subscription.get_mappings =
    this
      .scoringService
      .mappingCompetencyByParent({
        subject_id: this.form.controls['subject_id'].value,
        parent_level: this.getNewMappedCompetencyByLevelIdx(levelIdx).controls['competency_level'].value,
        parent_id: this.getNewMappedCompetencyByLevelIdx(levelIdx).controls['competency_id'].value,
      })
      .subscribe(res => {
        if (res.status) {
          const data = res.data || [];
          if (data.length > 0) {
            data.forEach(item => {
              this.getExistedMappedCompetenciesByLevelIdx(levelIdx).push(
                new FormGroup({
                  parent_level: new FormControl(item.parent_level),
                  parent_id: new FormControl(item.parent_id),
                  child_level: new FormControl(item.child_level),
                  child_id: new FormControl(item.child_id),
                  child_name: new FormControl(item.child_name),
                  competency_name: new FormControl(this.getNewMappedCompetencyByLevelIdx(levelIdx).controls['competency_name'].value),
                }),
              );
            });
          }
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.get_mappings = false;
        this.ref.detectChanges();
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.get_mappings = false;
        this.ref.detectChanges();
      });
  }

  deleteCompetencyMapping(levelIdx: number, childIdx: number): void {
    if (this.subscription.delete_mapping) {
      this.subscription.delete_mapping.unsubscribe();
    }
    this.loading.delete_mapping = true;
    this.subscription.delete_mapping =
      this
        .scoringService
        .mappingCompetencyDelete({
          subject_id: this.form.controls['subject_id'].value,
          parent_level: this.getExistedMappedCompetenciesByLevelIdx(levelIdx).at(childIdx).get('parent_level').value,
          parent_id: this.getExistedMappedCompetenciesByLevelIdx(levelIdx).at(childIdx).get('parent_id').value,
          child_level: this.getExistedMappedCompetenciesByLevelIdx(levelIdx).at(childIdx).get('child_level').value,
          child_id: this.getExistedMappedCompetenciesByLevelIdx(levelIdx).at(childIdx).get('child_id').value,
        })
        .subscribe(res => {
          if (res.status) {
            this.getExistedMappedCompetenciesByLevelIdx(levelIdx).removeAt(childIdx);
            this.toastr.success(code.success.data_deleted, code.success.success);
            this.getCompetenciesMapping(levelIdx);
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.delete_mapping = false;
          this.ref.detectChanges();
        }, err => {
          this.loading.delete_mapping = false;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        });
  }

  saveMappingCompetency(levelIdx): void {
    if (this.subscription.save_mappings) {
      this.subscription.save_mappings.unsubscribe();
    }
    this.loading.save_mappings = true;
    this.subscription.save_mappings =
    this
      .scoringService
      .mappingCompetencyAdd({
        subject_id: this.form.controls['subject_id'].value,
        parent_level: this.getNewMappedCompetencyByLevelIdx(levelIdx).controls['competency_level'].value,
        parent_id: this.getNewMappedCompetencyByLevelIdx(levelIdx).controls['competency_id'].value,
        child_level: this.getNewMappedCompetencyByLevelIdx(levelIdx).controls['child_level'].value,
        child_id: this.getNewMappedCompetencyByLevelIdx(levelIdx).controls['child_id'].value,
      })
      .subscribe(res => {
        if (res.status) {
          this.toastr.success(code.success.data_saved, code.success.success);
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.save_mappings = false;
        this.ref.detectChanges();
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.save_mappings = false;
        this.ref.detectChanges();
      });
  }
}
