import {Component, OnInit, ChangeDetectionStrategy, ViewChild, ChangeDetectorRef} from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {NgbModal, NgbModalRef} from '@ng-bootstrap/ng-bootstrap';
import {ScoringService} from '../../../@core/api/scoring.service';

interface TriggerModel {
  path: string;
  description: string;
  loading: boolean;
}

@Component({
  selector: 'skr-trigger-list',
  templateUrl: './trigger-list.component.html',
  styleUrls: ['./trigger-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TriggerListComponent implements OnInit {

  @ViewChild('inputQuizIdModal', {static: true}) inputQuizIdModal: NgbModalRef;
  modalRef;

  error = null;

  subscriber = {
    survey_list: null,
    school_filter: null,
    search: null,
  };

  loading = {
    table_loading : 0,
    delete: false,
    get_detail: false,
  };

  paramForm: FormGroup;
  heading: 'Legger';
  triggers: Array<TriggerModel> = [
    {
      path: 'comment-competencies',
      description: 'Run Generate Comment Competencies',
      loading: false,
    },
    {
      path: 'score-recalculate',
      description: 'Run Recalculate Score',
      loading: false,
    },
    {
      path: 'save-quiz-result-to-academic-score',
      description: 'Run Save Quiz Result To Academic Score',
      loading: false,
    },
  ];
  quizId: number;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private toastr: NbToastrService,
    private modal: NgbModal,
    private scoringService: ScoringService,
    private ref: ChangeDetectorRef,
  ) { }

  ngOnInit(): void {
    this.initParamForm();
  }

  initParamForm(): void {
    this.paramForm = new FormGroup({
      'academic_year': new FormControl(null),
      'period_id': new FormControl(null),
      'school_level_relation_id': new FormControl(null),
      'school_location_id': new FormControl(null),
      'school_level_id': new FormControl(null),
      'year_level_id': new FormControl(null),
      'pathway_id': new FormControl(null),
      'class_id': new FormControl(null),
      'angkatan': new FormControl(null),
    });
  }

  onChangeAcademicYear(item) {
    this.paramForm.controls['academic_year'].markAsTouched();
    this.paramForm.controls['academic_year'].setValue(item ? item.academic_year : null);

    this.paramForm.controls['period_id'].markAsTouched();
    this.paramForm.controls['period_id'].setValue(item ? item.period_id : null);

    this.paramForm.controls['angkatan'].markAsTouched();
    this.paramForm.controls['angkatan'].setValue(item ? item.angkatan : null);

    this.paramForm.controls['school_location_id'].setValue(null);
    this.paramForm.controls['school_level_id'].setValue(null);
    this.paramForm.controls['school_level_relation_id'].setValue(null);
    this.paramForm.controls['year_level_id'].setValue(null);
    this.paramForm.controls['class_id'].setValue(null);
  }

  onChangeSchoolLevelRelation(item) {
    this.paramForm.controls['school_location_id'].markAsTouched();
    this.paramForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);

    this.paramForm.controls['school_level_id'].markAsTouched();
    this.paramForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);

    this.paramForm.controls['school_level_relation_id'].setValue(null);
    this.paramForm.controls['year_level_id'].setValue(null);
    this.paramForm.controls['class_id'].setValue(null);

  }

  onChangeYearLevelRelation(item) {
    this.paramForm.controls['year_level_id'].markAsTouched();
    this.paramForm.controls['year_level_id'].setValue(item ? item.year_level_id : null);

    this.paramForm.controls['school_level_relation_id'].markAsTouched();
    this.paramForm.controls['school_level_relation_id'].setValue(item ? item.school_level_relation_id : null);

    this.paramForm.controls['pathway_id'].markAsTouched();
    this.paramForm.controls['pathway_id'].setValue(item ? item.pathway_id : null);

    this.paramForm.controls['class_id'].setValue(null);

  }

  onChangeClass(item) {
    this.paramForm.controls['class_id'].markAsTouched();
    this.paramForm.controls['class_id'].setValue(item ? item.class_id : null);
  }


  runTrigger(trigger: TriggerModel) {
    if (trigger.path === 'save-quiz-result-to-academic-score') {
      this.popUpInputQuizId();
      return;
    }
    trigger.loading = true;

    if (trigger.path === 'score-recalculate') {
      this.scoringService.recalculateScore(this.paramForm.value)
        .subscribe((response: any) => {
          if (response.status) {
            this.toastr.success('Score Recalculated Successfully', 'Success');
          } else {
            this.toastr.warning('[' + this.heading + '] ' + response['message'], 'Invalid Response');
          }
          trigger.loading = false;
          this.ref.detectChanges();
        }, error => {
          trigger.loading = false;
          this.toastr.danger('[' + this.heading + '] Cannot access server endpoint!', 'Connection Error');
        });
    }

    if (trigger.path === 'comment-competencies') {
      this.scoringService.generateCommentCompetencies(this.paramForm.value)
        .subscribe((response: any) => {
          if (response.status) {
            this.toastr.success('Comment Competency Generated Successfully', 'Success');
          } else {
            this.toastr.warning('[' + this.heading + '] ' + response['message'], 'Invalid Response');
          }
          trigger.loading = false;
          this.ref.detectChanges();
        }, error => {
          trigger.loading = false;
          this.toastr.danger('[' + this.heading + '] Cannot access server endpoint!', 'Connection Error');
        });
    }

  }

  popUpInputQuizId() {
    this.modalRef = this.modal.open(this.inputQuizIdModal, {
      size: 'xl',
      centered: true,
      backdrop: 'static',
      keyboard: false,
    });
    // this.modalService.open(this.modalQuizId, {size: 'sm'});
  }

  runTriggerSaveQuizResultToAcademicScore() {
    if (!this.quizId) {
      return;
    }
    this.modal.dismissAll();
    const trigger = this.triggers.find(i => i.path === 'save-quiz-result-to-academic-score');
    trigger.loading = true;
    const value = {
      quiz_id: this.quizId,
    };
    // this.triggerService.trigger(trigger.path, value)
    //   .subscribe((response: any) => {
    //     if (response['error'] === 0) {
    //       this.toastr.success('Trigger run background...', 'Success');
    //     } else {
    //       this.toastr.error('[' + this.heading + '] ' + response['message'], 'Invalid Response');
    //     }
    //     trigger.loading = false;
    //   }, error => {
    //     trigger.loading = false;
    //     this.toastr.error('[' + this.heading + '] Cannot access server endpoint!', 'Connection Error');
    //   });
  }
}
