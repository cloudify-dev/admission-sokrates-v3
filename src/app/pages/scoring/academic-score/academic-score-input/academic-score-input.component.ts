import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  ViewChild,
} from '@angular/core';
import {ScoringService} from '../../../../@core/api/scoring.service';
import {ScrollBoxService} from '../../../../@core/utils/scroll-box.service';
import {
  AcademicScoreParamModel,
  AcademicScoreTableModel,
  CompetencyModel,
  scoreInputValidator,
} from '../../../../@core/data/scoring';
import {code} from '../../../../@core/data/code';
import {NbDialogService, NbToastrService} from '@nebular/theme';
import {AcademicScoreInputDialogScoreComponent} from './academic-score-input-dialog-score/academic-score-input-dialog-score.component';
import {LocalStorageService} from '../../../../@core/utils/local-storage.service';
import {delay} from 'rxjs/operators';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import swal from 'sweetalert2';

@Component({
  selector: 'skr-academic-score-input',
  templateUrl: './academic-score-input.component.html',
  styleUrls: ['./academic-score-input.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AcademicScoreInputComponent implements OnInit, OnDestroy {

  @ViewChild('editDescriptionDialog') editDescriptionDialog: any;
  public academicScoreParam: AcademicScoreParamModel = {};
  data: AcademicScoreTableModel = null;

  scrollbarWidth = 0;

  orderByModel = false;
  orderBy = 'student_name';

  loading = {
    init: false,
    competency_hover: false,
    delete_student_scores_lowest_competency: false,
    delete_student_scores_competencies: false,
    edit_competency: false,
    auto_exclude: false,
    clone: false,
    get_competency: false,
  };

  error = {
    init: null,
    competency_hover: null,
    student_score_get: {},
    student_score_save: {},
  };

  subscription = {
    academic_score_header_change: null,
    init: null,
    competency_hover: null,
    student_score_get: {},
    student_score_save: {},
    delete_student_scores_lowest_competency: null,
    delete_student_scores_competencies: null,
    edit_competency: null,
    get_competency: null,
    auto_exclude: null,
    clone: null,
  };

  competencyHover: CompetencyModel = null;
  hideCompetencies = [];

  lowest;
  dialogRef;
  viewOnly = null;

  competency = null;

  public scoreInputValidator = scoreInputValidator;

  competencyForm: FormGroup;

  @ViewChild('inputScore') private inputScore: ElementRef;

  constructor(
    private scoringService: ScoringService,
    private scrollBoxService: ScrollBoxService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private dialogService: NbDialogService,
    private localStorageService: LocalStorageService,
  ) {
    this.scrollbarWidth = scrollBoxService.measureScrollbarWidth();
  }

  private static detectHeaderStudentHeight() {
    document
      .getElementById('table-fixed-header-student')
      .style
      .height = (document.getElementById('table-fixed-header').offsetHeight) + 'px';
  }

  ngOnInit(): void {
    this.initCompetencyForm();
    this.localStorageService
      .getItem(`client.academic_score_header.order_by`)
      .subscribe((orderBy: string | null) => {
        if (!orderBy) {
          return;
        }

        this.orderBy = orderBy;
        if (this.orderBy === 'nis') {
          this.orderByModel = true;
        }
      });

    this.subscription.academic_score_header_change = this.scoringService.academicScoreHeader$
      .subscribe(res => {
        this.academicScoreParam = res;
        this.show(!!res);
      });
  }

  ngOnDestroy(): void {
    if (this.subscription.academic_score_header_change) {
      this.subscription.academic_score_header_change.unsubscribe();
    }
  }

  initCompetencyForm(): void {
    this.competencyForm = new FormGroup({
      competency_level: new FormControl(null, Validators.required),
      competency_id: new FormControl(null, Validators.required),
      competency_name: new FormControl(null, Validators.required),
      competency_weight: new FormControl(null, Validators.required),
      competency_description: new FormControl(null),
    });
  }

  public show(res: boolean) {
    if (!res) {
      if (this.subscription.init && !this.subscription.init.closed) {
        this.subscription.init.unsubscribe();
      }
      this.error.init = null;
      this.loading.init = false;
      this.data = null;
      this.ref.markForCheck();
      return;
    }

    this.initData();
  }

  public onCompetencyHover(event: { isShown: boolean }, competency: CompetencyModel) {
    if (this.subscription.competency_hover) {
      this.subscription.competency_hover.unsubscribe();
    }

    if (!event.isShown) {
      return;
    }

    this.competencyHover = null;
    this.loading.competency_hover = true;
    this.error.competency_hover = null;

    this.subscription.competency_hover = this.scoringService
      .competencyGet(
        competency.competency_id,
        {
          subject_id: this.data.subject.subject_id,
          competency_level: competency.competency_level,
        },
      )
      .subscribe(res => {
        if (res.status) {
          this.competencyHover = res.data;
        } else {
          this.error.competency_hover = res.message;
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.competency_hover = false;
        this.ref.detectChanges();
      }, err => {
        this.error.competency_hover = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.competency_hover = false;
        this.ref.detectChanges();
      });
  }

  public trackByStudentId(index, item) {
    return item.student_id;
  }

  public trackByCompetencyId(index, item) {
    return item.competency_id;
  }

  public onFocusScore() {
    this.inputScore.nativeElement.focus();
  }

  public onScoreClick(studentId: number, competencyId: number): void {
    if (this.viewOnly === true) {
      return;
    }
    // score input
    if (this.data.student_score[studentId][competencyId].score === null) {

      if (this.data.student_score[studentId][competencyId].is_input) {
        return;
      }

      for (const student of this.data.students) {
        for (const competency of this.data.competencies_lowest) {
          this.data.student_score[student.student_id][competency.competency_id].is_input = false;
        }
      }

      this.data.student_score[studentId][competencyId].is_input = true;

      return;
    }

    // score view modal
    const dialogScore = this.dialogService.open(AcademicScoreInputDialogScoreComponent, {
      autoFocus: true,
      closeOnBackdropClick: false,
      closeOnEsc: false,
      context: {
        scoringService: this.scoringService,
        score: this.data.student_score[studentId][competencyId],
        subject: this.data.subject,
        competency: this.data.competencies_lowest.find(i => i.competency_id === competencyId),
      },
    });

    dialogScore.onClose
      .subscribe(_ => {
        this.scoreGet(studentId, competencyId);
        setTimeout(() => {
          this.scoreGet(studentId, competencyId, false);
        }, 300);
        this.ref.detectChanges();
      });
  }

  public onScoreCancel(studentId: number, competencyId: number) {
    this.data.student_score[studentId][competencyId].is_input = false;

    this.scoreGet(studentId, competencyId);
  }

  public onScoreSave(studentId: number, competencyId: number, event: KeyboardEvent, minScore: number, maxScore: number) {
    if (event.key !== 'Enter' && event.key !== 'Tab' && !(event.shiftKey && event.key === 'Tab')) {
      return;
    }

    event.preventDefault();

    this.data.student_score[studentId][competencyId].is_input = false;

    this.scoreSave(studentId, competencyId, minScore, maxScore);

    this.moveCursorInputScore(studentId, competencyId, event);
  }

  public changeOrderBy() {
    this.orderBy = this.orderBy === 'student_name' ? 'nis' : 'student_name';

    this.localStorageService
      .setItem('client.academic_score_header.order_by', this.orderBy)
      .subscribe();

    this.initData();
  }

  getCompetency(competency) {
    if (this.subscription.get_competency) {
      this.subscription.get_competency.unsubscribe();
    }

    this.loading.get_competency = true;
    this.subscription.get_competency =
      this
        .scoringService
        .competencyGet(competency.competency_id, {
          subject_id: this.academicScoreParam.subject_id,
          competency_level: competency.competency_level,
        })
        .subscribe(res => {
          if (res.status) {
            this.competencyForm.patchValue({
              competency_level: competency.competency_level,
              competency_id: res.data ? res.data.competency_id : null,
              competency_name: res.data ? res.data.competency_name : null,
              competency_description: res.data ? res.data.competency_description : null,
              competency_weight: res.data ? res.data.competency_weight : null,
            });
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.get_competency = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.get_competency = false;
          this.ref.detectChanges();
        });
  }

  private scrollableTable() {
    setTimeout(() => {
      AcademicScoreInputComponent.detectHeaderStudentHeight();
      this.onScrollTableFixedBody();
    });
  }

  private onScrollTableFixedBody() {
    let body, header, sidebar;
    body = document.getElementById('table-fixed-body') as HTMLElement;
    sidebar = document.getElementById('table-fixed-sidebar') as HTMLElement;
    header = document.getElementById('table-fixed-header') as HTMLElement;

    body.onscroll = function () {
      header.scrollLeft = this.scrollLeft;
      sidebar.scrollTop = this.scrollTop;
    };
  }

  private moveCursorInputScore(studentId: number, competencyId: number, event: KeyboardEvent) {
    const studentIdx = this.data.students.map(i => i.student_id).indexOf(studentId);
    const competencyIdx = this.data.competencies_lowest.map(i => i.competency_id).indexOf(competencyId);

    let studentIdxNext = studentIdx;
    let competencyIdxNext = competencyIdx;

    let studentIdNext = null;
    let competencyIdNext = null;
    do {
      if (event.key === 'Enter') {
        studentIdxNext++;
      } else if (event.key === 'Tab') {
        if (event.shiftKey) {
          competencyIdxNext--;
        } else {
          competencyIdxNext++;
        }
      }

      studentIdNext = this.data.students[studentIdxNext].student_id;
      competencyIdNext = this.data.competencies_lowest[competencyIdxNext].competency_id;

      if (
        (studentIdxNext < 0 && studentIdxNext >= this.data.students.length)
        || (competencyIdxNext < 0 && competencyIdxNext >= this.data.competencies_lowest.length)
        || (
          !this.data.student_score[studentIdNext][competencyIdNext].score
          && !this.data.student_score[studentIdNext][competencyIdNext].is_loading
        )
      ) {
        break;
      }
    } while (true);

    this.data.student_score[studentIdNext][competencyIdNext].is_input = true;
  }

  onEditDescription(): void {
    if (this.subscription.edit_competency) {
      this.subscription.edit_competency.unsubscribe();
    }

    this.loading.edit_competency = true;
    this.subscription.edit_competency =
      this
        .scoringService
        .academicScoreCompetencyUpdate({
          subject_id: this.academicScoreParam.subject_id,
          competency: this.competencyForm.value,
        })
        .subscribe(res => {
          if (res.status) {
            this.toastr.success(code.success.data_updated, code.success.success);
            this.dialogRef.close();
            this.initData();
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.edit_competency = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.edit_competency = false;
          this.ref.detectChanges();
        });
  }

  onClickCompetency(competency: any): void {
    if (this.viewOnly === true) {
      return;
    }

    this.competency = competency;
    this.dialogRef = this.dialogService.open(this.editDescriptionDialog, {});
    if (this.competency) {
      this.getCompetency(this.competency);
    }
  }

  onClickAutoExclude(): void {
    let score = 0;
    swal.fire({
      title: 'Auto Exclude',
      text: 'Maximum competencies score',
      input: 'number',
      showCancelButton: true,
      reverseButtons: true,
      allowEnterKey: false,
      allowOutsideClick: false,
      allowEscapeKey: false,
      cancelButtonColor: '#cc8800',
      confirmButtonColor: '#3085d6',
      confirmButtonText: 'Run',
      cancelButtonText: 'Cancel',
      inputValidator: (value) => {
        if (!value || (+value < 0 || +value > 100)) {
          return 'Score must be between 0 - 100!';
        }
      },
    })
      .then((btn) => {
        if (btn.isConfirmed) {
          score = +btn.value;
          this.autoExclude(+btn.value);
        }
        this.ref.detectChanges();
      });
  }

  onClickClone(): void {
    swal.fire({
      title: 'Are you sure?',
      text: 'You will clone this competencies!',
      showCloseButton: true,
      showCancelButton: true,
      allowEnterKey: false,
      allowOutsideClick: false,
      allowEscapeKey: false,
      icon: 'warning',
      confirmButtonText: 'Yes',
      cancelButtonText: 'Cancel',
    })
      .then((btn) => {
        if (btn.isConfirmed) {
          this.cloneCompetencies();
        }
      });
  }

  onClickDelete(): void {
    swal.fire({
      title: 'Are you sure?',
      text: 'You will delete this competencies!',
      showCloseButton: true,
      showCancelButton: true,
      allowEnterKey: false,
      allowOutsideClick: false,
      allowEscapeKey: false,
      icon: 'warning',
      confirmButtonText: 'Yes',
      cancelButtonText: 'Cancel',
    })
      .then((btn) => {
        if (btn.isConfirmed) {
          this.deleteCompetenciesAndStudentScores();
        }
      });
  }

  cloneCompetencies(): void {
    if (this.subscription.clone) {
      this.subscription.clone.unsubscribe();
    }

    this.loading.clone = true;
    this.subscription.clone =
      this
        .scoringService
        .academicScoreCloneCompetency({
          subject_id: this.competency.subject_id,
          competency_level: this.competency.competency_level,
          competency_id: this.competency.competency_id,
        })
        .subscribe(res => {
          if (res.status) {
            this.toastr.success(code.success.data_updated, code.success.success);
            const competencies = res.data;
            for (const competency of competencies) {
              for (const student of this.data.students) {
                this.data.student_score[student.student_id][competency.competency_id] = {
                  competency_id: competency.competency_id,
                  competency_level: competency.competency_level,
                  score: null,
                  student_id: student.student_id,
                  subject_id: this.academicScoreParam.subject_id,
                };
              }
            }
            let parentId = this.competency.competency_id;
            const competencyTree = [];
            Object.entries(this.data.competency)
              .forEach(([, v]) => {
                const children = v.filter(i => i.parent_id === parentId);
                if (children.length > 0) {
                  parentId = children[0].competency_id;
                  competencyTree.push(...children);
                }
              });
            const lowestCompetency = Math.max(...competencyTree.map(i => i.competency_level));
            const lowestCompetencies = competencies.filter(i => i.competency_level === lowestCompetency);
            const c = competencies.filter(i => i.competency_level !== lowestCompetency);

            if (c.length > 0) {
              Object.entries(this.data.competency).forEach(([key, value]) => {
                c.concat(lowestCompetencies).forEach(i => {
                  if (value[0].competency_level === i.competency_level) {
                    value.push({
                      parent_id: i.parent_id,
                      rowspan: i.rowspan,
                      colspan: i.colspan,
                      competency_level: i.competency_level,
                      competency_id: i.competency_id,
                      competency_max_score: +i.competency_max_score,
                      competency_min_score: +i.competency_min_score,
                      subject_id: +i.subject_id,
                      competency_name: i.competency_name,
                    });
                  }
                });
              });
            }
            if (lowestCompetencies.length > 0) {
              this.data.competencies_lowest.push(...lowestCompetencies);
            }
            this.scrollableTable();
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.clone = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.clone = false;
          this.ref.detectChanges();
        });
  }

  deleteCompetenciesAndStudentScores(): void {
    if (this.subscription.delete_student_scores_competencies) {
      this.subscription.delete_student_scores_competencies.unsubscribe();
    }

    this.loading.delete_student_scores_competencies = true;
    this.subscription.delete_student_scores_competencies =
      this
        .scoringService
        .academicScoreDeleteCompetenciesAndStudentScores({
          subject_id: this.competency.subject_id,
          competency_level: this.competency.competency_level,
          competency_id: this.competency.competency_id,
          student_ids: this.data.students.map(i => +i.student_id),
        })
        .subscribe(res => {
          if (res.status) {
            this.toastr.success(code.success.data_updated, code.success.success);
            this.initData();
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.delete_student_scores_competencies = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.delete_student_scores_competencies = false;
          this.ref.detectChanges();
        });
  }

  deleteStudentScoresByLowestCompetency(competency: any): void {
    const studentScores: any = Object.entries(this.data.student_score)
      .map(([, value]) => {
        const competencies = Object.entries(value)
          .filter(([k]) => k === competency.competency_id)
          .map(([, v]) => v);
        return competencies.length > 0 ? competencies[0] : null;
      })
      .filter(i => i !== null);

    if (this.subscription.delete_student_scores_lowest_competency) {
      this.subscription.delete_student_scores_lowest_competency.unsubscribe();
    }

    this.loading.delete_student_scores_lowest_competency = true;
    this.subscription.delete_student_scores_lowest_competency =
      this
        .scoringService
        .academicScoreDeleteStudentScoresByLowestCompetency({
          competency_level: competency.competency_level,
          competency_id: competency.competency_id,
          subject_id: this.academicScoreParam.subject_id,
          student_ids: studentScores.map(i => +i.student_id),
        })
        .subscribe(res => {
          if (res.status) {
            this.toastr.success(code.success.data_updated, code.success.success);
            this.initData();
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.delete_student_scores_lowest_competency = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.delete_student_scores_lowest_competency = false;
          this.ref.detectChanges();
        });
  }

  autoExclude(score: number): void {

    const lowestCompetencies = [];

    Object.entries(this.data.competency)
      .forEach(([, value]) => {
        const c = Object.entries(value)
          .filter(([, v]) => v.parent_id === this.competency.competency_id)
          .map(([, v]) => v);
        if (c.length > 0) {
          lowestCompetencies.push(...c);
        }
      });

    if (this.subscription.auto_exclude) {
      this.subscription.auto_exclude.unsubscribe();
    }

    this.loading.auto_exclude = true;
    this.subscription.auto_exclude =
      this
        .scoringService
        .academicScoreAutoExclude({
          score,
          subject_id: this.competency.subject_id,
          competency_level: this.competency.competency_level + 1,
          competency_ids: lowestCompetencies.map(i => i.competency_id),
          student_ids: this.data.students.map(i => +i.student_id),
        })
        .subscribe(res => {
          if (res.status) {
            this.toastr.success(code.success.data_updated, code.success.success);
            this.initData();
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.auto_exclude = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.auto_exclude = false;
          this.ref.detectChanges();
        });
  }

  private initData() {
    if (this.subscription.init && !this.subscription.init.closed) {
      this.subscription.init.unsubscribe();
    }

    this.error.init = null;
    this.loading.init = true;
    this.data = null;

    this.ref.markForCheck();

    this.subscription.init = this.scoringService.academicScoreInit(
      {
        ...this.academicScoreParam,
        order_by: this.orderBy,
      },
    )
      .subscribe(res => {
        if (res.status) {
          this.data = res.data;
          if (res.data?.view_only === true || res.data?.view_only === false) {
            this.viewOnly = res.data?.view_only;
          }
          const lowestCompetencies = this.data.competencies_lowest;
          const competencies = Object.entries(this.academicScoreParam).filter(([key]) => key.includes('competency'));
          const competencyIds = [];
          for (const [, value] of competencies) {
            competencyIds.push(...value);
          }
          this.lowest = Math.max(...lowestCompetencies.map(i => +i.competency_level));
          this.loading.init = false;
          this.scrollableTable();
        } else {
          this.error.init = res.message;
          this.loading.init = false;
          this.toastr.danger(res.message, code.error.error);
        }
        this.ref.detectChanges();
        this.ref.markForCheck();
      }, err => {
        this.error.init = code.error.internal_server_error;
        this.loading.init = false;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.markForCheck();
        this.ref.detectChanges();
      });
  }

  private scoreGet(studentId: number, competencyId: number, scoreLowest = true) {
    const studentIdx = this.data.students.findIndex(i => i.student_id === studentId);
    if (studentIdx < 0) {
      return;
    }
    if (!scoreLowest) {
      competencyId = this.data.students[studentIdx].score.competency_id;
    }

    if (!this.subscription.student_score_get[studentId]) {
      this.subscription.student_score_get[studentId] = {};
    }

    if (!this.error.student_score_get[studentId]) {
      this.error.student_score_get[studentId] = {};
    }

    if (
      this.subscription.student_score_get[studentId]
      && this.subscription.student_score_get[studentId][scoreLowest ? competencyId : `${competencyId}-score`]
    ) {
      this.subscription.student_score_get[studentId][scoreLowest ? competencyId : `${competencyId}-score`].unsubscribe();
    }

    this.error.student_score_get[studentId][competencyId] = null;

    if (scoreLowest) {
      this.data.student_score[studentId][competencyId].is_loading = true;
    } else {
      this.data.students[studentIdx].score.is_loading = true;
    }
    this.ref.markForCheck();
    this.ref.detectChanges();

    this.subscription.student_score_get[studentId][scoreLowest ? competencyId : `${competencyId}-score`] = this.scoringService
      .academicScoreScoreGet({
        student_id: studentId,
        subject_id: this.data.subject.subject_id,
        competency_level: scoreLowest ? this.data.student_score[studentId][competencyId].competency_level : 1,
        competency_id: competencyId,
      })
      .subscribe(res => {
        if (res.status) {
          if (scoreLowest) {
            this.data.student_score[studentId][competencyId] = res.data;
          } else {
            const competencies = Object.entries(this.data.student_score[studentId])
              .filter(([, value]) => (
                value.competency_level === this.lowest
                && value.is_included === true
                && value.score !== null
              ))
              .map(([, value]) => +value.score);
            const totalData = competencies.length;
            const totalScore = competencies.reduce((partialSum, a) => partialSum + a, 0);
            this.data.students[studentIdx].score = res.data;
            this.data.students[studentIdx].score.score = totalData > 0 ? Math.round(totalScore / totalData) : null;
          }
        } else {
          this.error.student_score_get[studentId][competencyId] = res.message;
          this.toastr.danger(res.message, code.error.error);
        }

        if (scoreLowest) {
          this.data.student_score[studentId][competencyId].is_loading = false;
          this.data.student_score[studentId][competencyId].score_temp = null;
        } else {
          this.data.students[studentIdx].score.is_loading = false;
        }
        this.ref.detectChanges();
        this.ref.markForCheck();
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);

        if (scoreLowest) {
          this.data.student_score[studentId][competencyId].is_loading = false;
          this.data.student_score[studentId][competencyId].score_temp = null;
        } else {
          this.data.students[studentIdx].score.is_loading = false;
        }
        this.ref.detectChanges();
        this.ref.markForCheck();
      });
  }

  private scoreSave(studentId: number, competencyId: number, minScore: number, maxScore: number) {

    const score = this.data.student_score[studentId][competencyId].score_temp;

    if (score !== null && score !== undefined && score !== -1) {
      if (score < minScore || score > maxScore) {
        return;
      }
    }

    if (!this.subscription.student_score_save[studentId]) {
      this.subscription.student_score_save[studentId] = {};
    }

    if (!this.error.student_score_save[studentId]) {
      this.error.student_score_save[studentId] = {};
    }

    if (this.subscription.student_score_save[studentId] && this.subscription.student_score_save[studentId][competencyId]) {
      this.subscription.student_score_save[studentId][competencyId].unsubscribe();
    }

    this.error.student_score_save[studentId][competencyId] = null;
    this.data.student_score[studentId][competencyId].is_loading = true;

    this.subscription.student_score_save[studentId][competencyId] = this.scoringService
      .academicScoreScoreSave({
        student_id: studentId,
        subject_id: this.data.subject.subject_id,
        competency_level: this.data.student_score[studentId][competencyId].competency_level,
        competency_id: competencyId,
        score,
      })
      .pipe(delay(700))
      .subscribe(res => {
        if (res.status) {
          this.data.student_score[studentId][competencyId] = res.data;

          this.scoreGet(studentId, competencyId, false);
        } else {
          this.error.student_score_save[studentId][competencyId] = res.message;
          this.toastr.danger(res.message, code.error.error);
        }

        this.data.student_score[studentId][competencyId].score_temp = null;
        this.data.student_score[studentId][competencyId].is_loading = false;
        this.ref.detectChanges();
        this.ref.markForCheck();
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.data.student_score[studentId][competencyId].score_temp = null;
        this.data.student_score[studentId][competencyId].is_loading = false;
        this.ref.detectChanges();
        this.ref.markForCheck();
      });
  }
}
