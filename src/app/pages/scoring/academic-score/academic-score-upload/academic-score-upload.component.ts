import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {AcademicScoreParamModel, CompetencyModel} from '../../../../@core/data/scoring';
import {DropzoneComponent, DropzoneConfigInterface} from 'ngx-dropzone-wrapper';
import {FormControl} from '@angular/forms';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../../../@core/data/code';
import {saveAs} from 'file-saver';
import {ScoringService} from '../../../../@core/api/scoring.service';
import {ScrollBoxService} from '../../../../@core/utils/scroll-box.service';

@Component({
  selector: 'skr-academic-score-upload',
  templateUrl: './academic-score-upload.component.html',
  styleUrls: ['./academic-score-upload.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AcademicScoreUploadComponent implements OnInit, OnDestroy {

  data = false;
  public academicScoreParam: AcademicScoreParamModel = {};

  @ViewChild('dropzoneComponent') public dropzoneComponent: DropzoneComponent;

  scrollbarWidth = 0;

  error = {
    competency_hover: null,
  };

  loading = {
    export_excel: false,
    competency_hover: false,
  };

  subscription = {
    export_excel: null,
    academic_score_header_change: null,
    competency_hover: null,
  };

  preview = {
    show: false,
    error: true,
    error_list: [],
    competency: [],
    competencies_lowest: [],
    students: [],
    student_score: {},
  };

  competencyHover: CompetencyModel = null;

  dropzoneConfig: DropzoneConfigInterface = {
    url: 'http://localhost:3000/scoring/api/v1/academic-score/score/excel',
    method: 'POST',
    acceptedFiles: 'application/vnd.ms-excel, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    maxFiles: 1,
    parallelUploads: 1,
    uploadMultiple: false,
    autoProcessQueue: true,
    headers: {
      'Authorization': 'Bearer ',
      'Accept': 'application/json, text/plain, */*',
    },
  };

  private filesControl = new FormControl(null);

  constructor(
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
    private scrollBoxService: ScrollBoxService,
    private scoringService: ScoringService,
  ) {
  }

  ngOnInit(): void {
    this.scrollbarWidth = this.scrollBoxService.measureScrollbarWidth();

    this.subscription.academic_score_header_change = this.scoringService.academicScoreHeader$
      .subscribe(res => {
        this.academicScoreParam = res;
        this.show(!!res);
      });
  }

  ngOnDestroy() {
    if (this.subscription.academic_score_header_change) {
      this.subscription.academic_score_header_change.unsubscribe();
    }
  }

  public show(bool: boolean) {
    if (!bool) {
      this.data = false;
      this.ref.markForCheck();
      return;
    }

    this.data = true;
    this.ref.markForCheck();
  }

  onExportExcel() {
    if (this.subscription.export_excel && !this.subscription.export_excel.closed) {
      return;
    }

    this.loading.export_excel = true;
    this.subscription.export_excel = this.scoringService.academicScoreScoreExportExcel(this.academicScoreParam)
      .subscribe(res => {
        saveAs(res, 'Scoring - Kelas X - Matematika - Keterampilan.xlsx');

        this.loading.export_excel = false;
        this.ref.markForCheck();
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);

        this.loading.export_excel = false;
        this.ref.markForCheck();
      });
  }

  onFileDropped($event) {
  }

  onInputFile($event: File) {
    // const files = this.filesControl.value;
    // if (files.length > 1) {
    //   this.clear();
    //   return;
    // }
    //
    this.filesControl.setValue(null);

    if (!$event) {
      return;
    }

    this.filesControl.setValue($event);
  }

  onUploadSuccess($event) {
    if ($event[1].status) {
      this.preview = $event[1].data;
    } else {
      this.onUploadError($event);
    }
  }

  onUploadError($event) {
    this.dropzoneComponent.directiveRef.reset(true);
    this.dropzoneComponent.directiveRef.dropzone();
    this.toastr.danger(code.error.internal_server_error, code.error.error);
    this.onResetInput();
  }

  public clear(): void {
    this.filesControl.setValue([]);
  }

  onResetInput() {
    this.clear();

    this.preview = {
      show: false,
      error: true,
      error_list: [],
      competency: [],
      competencies_lowest: [],
      students: [],
      student_score: {},
    };
  }

  public trackByStudentId(index, item) {
    return item.student_id;
  }

  public trackByCompetencyId(index, item) {
    return item.competency_id;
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
          subject_id: this.academicScoreParam.subject_id,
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
      }, err => {
        this.error.competency_hover = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.competency_hover = false;
      });
  }
}
