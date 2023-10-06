import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import {CompetencyModel} from '../../../../@core/data/scoring';
import {NbToastrService} from '@nebular/theme';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ScoringService} from '../../../../@core/api/scoring.service';
import {code} from '../../../../@core/data/code';

@Component({
  selector: 'skr-competency-table',
  templateUrl: './competency-table.component.html',
  styleUrls: ['./competency-table.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CompetencyTableComponent implements OnInit, OnChanges {

  @Input()
  title = null;

  @Input()
  subjectId = null;

  @Input()
  competency = [];

  @Output()
  competencyChange = new EventEmitter<Array<Array<CompetencyModel>>>();

  @Output()
  saveComplete = new EventEmitter<boolean>();

  @Output()
  saveDraftComplete = new EventEmitter<boolean>();

  @Input()
  canEdit = true;

  /**
   * kalo true, component yang pake ini
   * harus punya logic save sendiri
   *
   * default nya false
   * pakai logic save yang ada di competency-table
   */
  @Input()
  independentSave = false;

  list = {
    competency_calculations: [
      'average', 'maximum', 'modus', 'sum',
    ],
  };

  mode = {
    edit: false,
  };

  loading = {
    competency_update: false,
  };

  subscription = {
    competency_update: null,
  };

  competencyIdObject = {};
  originalCompetency = [];
  deletedCompetencies = [];

  constructor(
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private scoringService: ScoringService,
  ) {
  }

  ngOnInit(): void {

  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes.competency) {
      this.originalCompetency = JSON.parse(JSON.stringify(this.competency));
    }
  }

  public trackByCompetencyId(index, item) {
    return item.competency_id;
  }

  changeMode(mode, status) {
    this.mode[mode] = status;

    if (!status) {
      // cancel edit mode
      this.saveDraftComplete.emit(true);
      this.competency = JSON.parse(JSON.stringify(this.originalCompetency));
      this.modeEditAllFalse(true);
      this.ref.markForCheck();
      this.competencyChange.emit(this.competency);
      this.saveComplete.emit(true);
      return;
    }

    // masuk ke edit mode
    this.competencyIdObject = Object.assign(
      {},
      ...[]
        .concat
        .apply([], this.competency)
        .map(item => ({
          [item.competency_id]: {
            competency_level: item.competency_level,
            mode_edit: false,
          },
        })),
    );

    this.saveDraftComplete.emit(false);
  }

  onSave() {
    this.saveDraftComplete.emit(true);
    this.modeEditAllFalse();

    this.mode['edit'] = false;

    this.ref.detectChanges();

    if (this.independentSave) {
      this.competencyChange.emit(this.competency);
    } else {
      // update Competency
      this.competencyUpdate();
    }
  }

  showPopUpEdit(competency: CompetencyModel) {
    if (
      !this.mode.edit
      || this.competencyIdObject[competency.competency_id].mode_edit
    ) {
      return;
    }

    this.modeEditAllFalse();

    this.competencyIdObject[competency.competency_id].form = this.newCompetencyFormGroup(competency);
    this.competencyIdObject[competency.competency_id].mode_edit = true;

    this.ref.detectChanges();
  }

  modeEditAllFalse(backToOriginalData = false) {
    for (const competencyId of Object.keys(this.competencyIdObject)) {
      this.competencyIdObject[competencyId].form = null;
      this.competencyIdObject[competencyId].mode_edit = false;

      if (this.competencyIdObject[competencyId].recently_added) {
        this.competencyRemove(competencyId);
      }

      if (backToOriginalData) {
        if (
          !this.competencyIdObject[competencyId].original
          || !this.competency[this.competencyIdObject[competencyId].competency_level - 1]
        ) {
          continue;
        }

        const originalIndex = (this.competency[this.competencyIdObject[competencyId].competency_level - 1] as Array<CompetencyModel>)
          .findIndex(i => +i.competency_id === +competencyId);

        if (
          originalIndex < 0
          || !this.competency[this.competencyIdObject[competencyId].competency_level - 1][originalIndex]
        ) {
          continue;
        }

        this.competency[this.competencyIdObject[competencyId].competency_level - 1][originalIndex] =
          this.competencyIdObject[competencyId].original;
      }
    }
  }

  cancelEditCompetency(competency) {
    this.competencyIdObject[competency.competency_id].form = null;
    this.competencyIdObject[competency.competency_id].mode_edit = false;

    if (this.competencyIdObject[competency.competency_id].recently_added) {
      this.competencyRemove(competency.competency_id);
    }

    this.ref.detectChanges();
  }

  saveEditCompetency(competency: CompetencyModel) {
    const competencyUpdate: CompetencyModel = this.competencyIdObject[competency.competency_id].form.value;
    this.competencyIdObject[competency.competency_id].original = JSON.parse(JSON.stringify(competency));

    if (this.competencyIdObject[competency.competency_id].recently_added) {
      this.competencyIdObject[competency.competency_id].recently_added = false;
    }

    competency.competency_name = competencyUpdate.competency_name;
    competency.competency_description = competencyUpdate.competency_description;
    competency.competency_weight = competencyUpdate.competency_weight;
    competency.competency_calculation = competencyUpdate.competency_calculation;
    competency.competency_min_score = competencyUpdate.competency_min_score;
    competency.competency_max_score = competencyUpdate.competency_max_score;

    this.modeEditAllFalse();

    this.ref.detectChanges();
  }

  newCompetencyFormGroup(competency: CompetencyModel = null) {
    return new FormGroup({
      competency_name: new FormControl(
        competency ? competency.competency_name : null,
        {
          validators: [
            Validators.required,
            Validators.minLength(1),
          ],
        },
      ),
      competency_description: new FormControl(competency ? competency.competency_description : null),
      competency_calculation: new FormControl(competency ? competency.competency_calculation : 'average', Validators.required),
      competency_weight: new FormControl(competency ? competency.competency_weight : 1, {
        validators: [
          Validators.required,
          Validators.min(0),
          Validators.max(100),
        ],
      }),
      competency_min_score: new FormControl(competency ? competency.competency_min_score : 0, {
        validators: [
          Validators.required,
          Validators.min(0),
          Validators.max(100),
        ],
      }),
      competency_max_score: new FormControl(competency ? competency.competency_max_score : 100, {
        validators: [
          Validators.required,
          Validators.min(0),
          Validators.max(100),
        ],
      }),
      is_new: new FormControl(competency ? competency.is_new : false),
    });
  }

  competencyUpdate() {
    this.loading.competency_update = true;

    if (this.subscription.competency_update) {
      this.subscription.competency_update.unsubscribe();
    }

    this.ref.markForCheck();

    this.subscription.competency_update = this.scoringService.competenciesUpdate({
      subject_id: this.subjectId,
      competency: this.competency,
      deleted_competencies: this.deletedCompetencies,
    })
      .subscribe(res => {
        if (res.status) {
          this.saveComplete.emit(true);
          this.toastr.success(code.success.data_updated, code.success.success);
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.competency_update = false;
        this.ref.markForCheck();
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.competency_update = false;
        this.ref.markForCheck();
      });
  }

  nested(
    competencies: Array<CompetencyModel>,
    id = null,
    link = 'parent_id',
  ) {
    return competencies
      .filter(item => item[link] === id)
      .map(item => {
        return {
          ...item,
          colspan: 1,
          rowspan: 1,
          children: this.nested(competencies, item.competency_id),
        };
      });
  }

  flatten(
    level: number,
    totalLevel: number,
    competenciesMap: Array<Array<CompetencyModel>>,
    competenciesTree: Array<CompetencyModel>,
  ) {

    if (competenciesTree.length === 0 && level < totalLevel) {
      if (level !== 0) {
        competenciesMap[level - 1][competenciesMap[level - 1].length - 1]
          .rowspan = totalLevel - level + 1;
      }

      return 1;
    }

    let colspan = 0;
    for (const competency of competenciesTree) {
      const countMap = competenciesMap[level].length;

      competenciesMap[level].push(competency);
      competenciesMap[level][countMap].colspan = this.flatten(
        level + 1,
        totalLevel,
        competenciesMap,
        competency.children,
      );

      colspan += competenciesMap[level][countMap].colspan;

      if (competency.children.length === 0) {
        competenciesMap[level][countMap].has_child = false;
      }

      delete competenciesMap[level][countMap].children;
    }

    return colspan || 1;
  }

  competencyRemove(competencyId) {
    const competencies = [].concat(...this.competency) as Array<CompetencyModel>;
    const competencyIdx = competencies.findIndex(i => i.competency_id === competencyId);
    if (competencyIdx < 0) {
      return;
    }

    competencies.splice(competencyIdx, 1);

    if (this.competencyIdObject[competencyId]) {
      delete this.competencyIdObject[competencyId];
    }

    this.rebuildCompetency(competencies);
  }

  moveDown(competencies: Array<CompetencyModel>, parentId, competencyLevel, competencyId) {
    const competencyIdx = competencies.findIndex(i => i.competency_id === competencyId);
    if (competencyIdx < 0) {
      return;
    }

    competencies[competencyIdx].is_new = true;
    competencies[competencyIdx].parent_id = parentId;
    competencies[competencyIdx].competency_level = competencyLevel + 1;
    for (const competency of competencies) {
      if (competency.parent_id !== competencies[competencyIdx].competency_id) {
        continue;
      }

      this.moveDown(
        competencies,
        competencies[competencyIdx].competency_id,
        competencies[competencyIdx].competency_level,
        competency.competency_id,
      );
    }
  }

  competencyAdd(competency: CompetencyModel, position: 'top' | 'right' | 'bottom' | 'left') {
    let competencyLevelTotal = this.competency.length;
    const competencies = [].concat(...this.competency) as Array<CompetencyModel>;

    const competencyIds = competencies.filter(i => !isNaN(i.competency_id)).map(i => i.competency_id);
    let competencyIdNew = 0;
    if (competencyIds.length > 0) {
      competencyIdNew = Math.max(...competencyIds);
    }
    competencyIdNew++;

    let competencyLevel = competency.competency_level;
    let parentId = competency.parent_id;
    if (position === 'bottom') {
      competencyLevel++;
      competencyLevelTotal++;
      parentId = competency.competency_id;
    } else if (position === 'top') {

      this.moveDown(competencies, competencyIdNew, competencyLevel, competency.competency_id);
    }

    const competencyNew = {
      is_new: true,
      parent_id: parentId,
      competency_level: competencyLevel,
      competency_id: competencyIdNew,
      competency_name: 'New',
      competency_description: null,
      competency_calculation: competency.competency_calculation,
      competency_weight: competency.competency_weight,
      competency_min_score: competency.competency_min_score,
      competency_max_score: competency.competency_max_score,
    };
    competencies.push(competencyNew);

    this.modeEditAllFalse();
    this.competencyIdObject[competencyIdNew] = {
      competency_level: competencyLevel,
      mode_edit: true,
      recently_added: true,
      form: this.newCompetencyFormGroup(competencyNew),
    };

    this.rebuildCompetency(competencies);
  }

  rebuildCompetency(competencies: Array<CompetencyModel>) {
    const competencyLevelTotal = [...new Set(competencies.map(i => i.competency_level))].length;
    const competenciesTree = this.nested(competencies);
    const competenciesMap = new Array(competencyLevelTotal);
    for (let i = 0; i < competencyLevelTotal; ++i) {
      competenciesMap[i] = [];
    }
    this.flatten(0, competencyLevelTotal, competenciesMap, competenciesTree);
    this.competency = competenciesMap;
    const newCompetencies = ([].concat(...this.competency) as Array<CompetencyModel>)
      .map(i => {
        return {
          competency_level: i.competency_level,
          competency_id: i.competency_id,
        };
      });

    this.deletedCompetencies = [].concat(...this.originalCompetency)
      .map(i => {
        return {
          competency_level: i.competency_level,
          competency_id: i.competency_id,
        };
      })
      .filter(i => newCompetencies
        .findIndex(j => i.competency_level === j.competency_level
          && i.competency_id === j.competency_id) < 0);

    this.ref.markForCheck();
  }
}
