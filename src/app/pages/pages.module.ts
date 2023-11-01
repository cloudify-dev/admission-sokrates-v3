import {NgModule} from '@angular/core';
import {NbMenuModule, NbSpinnerModule} from '@nebular/theme';

import {ThemeModule} from '../@theme/theme.module';
import {PagesComponent} from './pages.component';
// import {DashboardModule} from './dashboard/dashboard.module';
import {PagesRoutingModule} from './pages-routing.local.module';
import {AdminService} from '../@core/api/admin.service';
// import {SurveyService} from '../@core/api/survey.service';
import {SurveyPreviewAnswerModule} from '../@core/components/survey-preview-answer/survey-preview-answer.module';

@NgModule({
  imports: [
    PagesRoutingModule,
    ThemeModule,
    NbMenuModule,
    // DashboardModule,
    NbSpinnerModule,
    SurveyPreviewAnswerModule,
  ],
  declarations: [
    PagesComponent,
  ],
  providers: [
    // SurveyService,
    AdminService,
  ],
})
export class PagesModule {
}
