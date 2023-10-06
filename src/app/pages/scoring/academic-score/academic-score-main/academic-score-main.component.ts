import {ChangeDetectionStrategy, Component, OnInit} from '@angular/core';
import {AcademicScoreParamModel} from '../../../../@core/data/scoring';
import {AcademicScoreInputComponent} from '../academic-score-input/academic-score-input.component';
import {AcademicScoreUploadComponent} from '../academic-score-upload/academic-score-upload.component';
import {ScoringService} from '../../../../@core/api/scoring.service';

@Component({
  selector: 'skr-academic-score-main',
  templateUrl: './academic-score-main.component.html',
  styleUrls: ['./academic-score-main.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AcademicScoreMainComponent implements OnInit {

  formValid = false;
  mode: 'input' | 'upload' = 'input';
  academicScoreParam: AcademicScoreParamModel = {};

  constructor(
    private scoringService: ScoringService,
  ) {
  }

  ngOnInit(): void {
  }

  public showMode(bool: boolean) {
    if (!bool) {
      this.formValid = false;
      this.scoringService.academicScoreHeaderChange(null);
      return;
    }

    if (this.mode) {
      this.scoringService.academicScoreHeaderChange(this.academicScoreParam);
    }

    this.formValid = true;
  }

  onOutletLoaded(component: AcademicScoreInputComponent | AcademicScoreUploadComponent) {
    if (this.formValid) {
      component.academicScoreParam = this.academicScoreParam;
      component.show(true);
    }
  }

}
