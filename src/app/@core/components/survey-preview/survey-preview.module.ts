import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {NgSelectModule} from '@ng-select/ng-select';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {SurveyService} from '../../api/survey.service';
import {SurveyPreviewComponent} from './survey-preview.component';
import {NbButtonModule, NbRadioModule, NbStepperModule} from '@nebular/theme';
import {NgbRatingModule} from '@ng-bootstrap/ng-bootstrap';
import {TranslateModule} from '@ngx-translate/core';

@NgModule({
  declarations: [SurveyPreviewComponent],
  imports: [
    CommonModule,
    NgSelectModule,
    FormsModule,
    NbStepperModule,
    ReactiveFormsModule,
    NbButtonModule,
    NgbRatingModule,
    TranslateModule,
    NbRadioModule,
  ],
  providers: [SurveyService],
  exports: [SurveyPreviewComponent],
})
export class SurveyPreviewModule { }

