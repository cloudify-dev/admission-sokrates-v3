import {NgModule} from '@angular/core';
import {StudentAdditionalDataRoutingModule} from './student-additional-data-routing.module';
import {StudentAdditionalDataComponent} from './student-additional-data.component';
import {MedicalRecordComponent} from './medical-record/medical-record.component';
import {OthersDataComponent} from './others-data/others-data.component';
import {AchievementListComponent} from './achievement/achievement-list/achievement-list.component';
import {AchievementAddComponent} from './achievement/achievement-add/achievement-add.component';
import {AchievementEditComponent} from './achievement/achievement-edit/achievement-edit.component';
import {OrganizationHistoryListComponent} from './organization-history/organization-history-list/organization-history-list.component';
import {OrganizationHistoryAddComponent} from './organization-history/organization-history-add/organization-history-add.component';
import {OrganizationHistoryEditComponent} from './organization-history/organization-history-edit/organization-history-edit.component';
import {AchievementComponent} from './achievement/achievement.component';
import {InternshipComponent} from './internship/internship.component';
import {InternshipListComponent} from './internship/internship-list/internship-list.component';
import {InternshipAddComponent} from './internship/internship-add/internship-add.component';
import {InternshipEditComponent} from './internship/internship-edit/internship-edit.component';
import {CommonModule} from '@angular/common';
import {
  NbAlertModule, NbButtonModule,
  NbCardModule,
  NbCheckboxModule, NbDatepickerModule,
  NbIconModule, NbInputModule, NbRouteTabsetModule, NbSelectModule,
  NbSpinnerModule,
  NbTabsetModule,
} from '@nebular/theme';
import {TranslateModule} from '@ngx-translate/core';
import {StudentModule} from '../student.module';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {AcademicYearModule} from '../../../@theme/components/select-options/academic-year/academic-year.module';
import {SchoolLevelAndLocationFilteredModule} from '../../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module';
import {YearLevelFilteredModule} from '../../../@theme/components/select-options/year-level-filtered/year-level-filtered.module';
import {NgSelectModule} from '@ng-select/ng-select';
import {SweetAlert2Module} from '@sweetalert2/ngx-sweetalert2';
import {AlertIntroduceSokratesNextModule} from '../../../@core/components/alert-introduce-sokrates-next/alert-introduce-sokrates-next.module';
import {NgxDatatableModule} from '@swimlane/ngx-datatable';
import {RouterModule} from '@angular/router';
import {SchoolLevelRelationModule} from '../../../@theme/components/select-options/school-level-relation/school-level-relation.module';
import {AdditionalCategoryModule} from '../../../@theme/components/select-options/additional-category/additional-category.module';
import {StudentDataModule} from '../../../@theme/components/select-options/student/student.module';
import {SelectClassModule} from '../../../@core/components/select-class/select-class.module';
import {OrganizationHistoryComponent} from './organization-history/organization-history.component';
import {NbMomentDateModule} from '@nebular/moment';

@NgModule({
    declarations: [
        StudentAdditionalDataComponent,
        MedicalRecordComponent,
        OthersDataComponent,
        AchievementComponent,
        AchievementListComponent,
        AchievementAddComponent,
        AchievementEditComponent,
        InternshipComponent,
        InternshipListComponent,
        InternshipAddComponent,
        InternshipEditComponent,
        OrganizationHistoryComponent,
        OrganizationHistoryListComponent,
        OrganizationHistoryAddComponent,
        OrganizationHistoryEditComponent,
    ],
    imports: [
        CommonModule,
        StudentAdditionalDataRoutingModule,
        NbCardModule,
        NbTabsetModule,
        NbSpinnerModule,
        TranslateModule,
        StudentModule,
        NbAlertModule,
        ReactiveFormsModule,
        AcademicYearModule,
        SchoolLevelAndLocationFilteredModule,
        YearLevelFilteredModule,
        StudentDataModule,
        NgSelectModule,
        FormsModule,
        SweetAlert2Module,
        AlertIntroduceSokratesNextModule,
        NgxDatatableModule,
        RouterModule,
        NbIconModule,
        NbCheckboxModule,
        SchoolLevelRelationModule,
        NbDatepickerModule,
        NbMomentDateModule,
        NbSelectModule,
        AdditionalCategoryModule,
        NbRouteTabsetModule,
        NbButtonModule,
        NbInputModule,
        SelectClassModule,
    ],
    exports: [
        StudentAdditionalDataComponent,
    ],
})
export class StudentAdditionalDataModule {
}
