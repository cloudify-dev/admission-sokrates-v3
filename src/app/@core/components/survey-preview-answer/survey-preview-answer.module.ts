import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {NgSelectModule} from '@ng-select/ng-select';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {SurveyService} from '../../api/survey.service';
import {NbButtonModule, NbCardModule, NbRadioModule, NbSpinnerModule, NbStepperModule} from '@nebular/theme';
import {NgbRatingModule} from '@ng-bootstrap/ng-bootstrap';
import {TranslateModule} from '@ngx-translate/core';
import {SurveyPreviewAnswerComponent} from './survey-preview-answer.component';

@NgModule({
  declarations: [SurveyPreviewAnswerComponent],
  imports: [
    CommonModule,
    NgSelectModule,
    FormsModule,
    NbStepperModule,
    ReactiveFormsModule,
    NgbRatingModule,
    TranslateModule,
    NbButtonModule,
    NbSpinnerModule,
    NbRadioModule,
    NbCardModule,
  ],
  providers: [SurveyService],
  exports: [SurveyPreviewAnswerComponent],
})
export class SurveyPreviewAnswerModule { }

