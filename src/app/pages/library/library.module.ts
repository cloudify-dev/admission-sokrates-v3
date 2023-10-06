import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';
import { LibraryRoutingModule } from './library-routing.module';
import {
    NbAlertModule,
    NbAutocompleteModule,
    NbButtonModule,
    NbCardModule, NbDatepickerModule,
    NbFormFieldModule,
    NbIconModule,
    NbInputModule,
    NbOptionModule,
    NbSelectModule,
    NbSpinnerModule,
} from '@nebular/theme';
import { LocationEditComponent } from './location/location-edit/location-edit.component';
import { NgModule } from '@angular/core';
import { LocationAddComponent } from './location/location-add/location-add.component';
import { LocationListComponent } from './location/location-list/location-list.component';
import { LocationComponent } from './location/location.component';
import { LibraryComponent } from './library.component';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { DirectiveModule } from '../../@core/directives/directive.module';
import { CategoryComponent } from './category/category.component';
import { CategoryAddComponent } from './category/category-add/category-add.component';
import { CategoryEditComponent } from './category/category-edit/category-edit.component';
import { CategoryListComponent } from './category/category-list/category-list.component';
import { LibraryService } from '../../@core/api/library.service';
import { NgSelectModule } from '@ng-select/ng-select';
import { FormatComponent } from './format/format.component';
import { FormatListComponent } from './format/format-list/format-list.component';
import { FormatAddComponent } from './format/format-add/format-add.component';
import { FormatEditComponent } from './format/format-edit/format-edit.component';
import { PublisherComponent } from './publisher/publisher.component';
import { PublisherAddComponent } from './publisher/publisher-add/publisher-add.component';
import { PublisherListComponent } from './publisher/publisher-list/publisher-list.component';
import { PublisherEditComponent } from './publisher/publisher-edit/publisher-edit.component';
import { CollectionComponent } from './collection/collection.component';
import { CollectionListComponent } from './collection/collection-list/collection-list.component';
import { CollectionAddComponent } from './collection/collection-add/collection-add.component';
import { CollectionEditComponent } from './collection/collection-edit/collection-edit.component';
import { CollectionUploadComponent } from './collection/collection-upload/collection-upload.component';
import { SchoolLocationModule } from '../../@theme/components/select-options/school-location/school-location.module';
import { FileService } from '../../@core/utils/file.service';
import {
  SelectLibraryLocationsModule,
} from '../../@core/components/select-library-locations/select-library-locations.module';
import {
  SchoolLevelAndLocationFilteredModule,
} from '../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module';
import {NbDateFnsDateModule} from '@nebular/date-fns';
import { BorrowComponent } from './borrow/borrow.component';
import {SelectUserLibraryModule} from '../../@core/components/select-user-library/select-user-library.module';
import { AuditComponent } from './audit/audit.component';
import { AuditListComponent } from './audit/audit-list/audit-list.component';
import { ReturnComponent } from './return/return.component';
import { ReturnListComponent } from './return/return-list/return-list.component';
import { TransactionHistoryComponent } from './transaction-history/transaction-history.component';
import {AcademicYearModule} from '../../@theme/components/select-options/academic-year/academic-year.module';
import { TransactionHistoryUploadComponent } from './transaction-history/transaction-history-upload/transaction-history-upload.component';
import { TransactionHistoryListComponent } from './transaction-history/transaction-history-list/transaction-history-list.component';
import { SettingRuleComponent } from './setting-rule/setting-rule.component';
import { SettingRuleListComponent } from './setting-rule/setting-rule-list/setting-rule-list.component';
import { SettingRuleAddOrEditComponent } from './setting-rule/setting-rule-add-or-edit/setting-rule-add-or-edit.component';
import {SelectLibraryRoleModule} from '../../@core/components/select-library-role/select-library-role.module';

@NgModule({
  declarations: [
    LibraryComponent,
    LocationComponent,
    LocationListComponent,
    LocationAddComponent,
    LocationEditComponent,
    CategoryComponent,
    CategoryAddComponent,
    CategoryEditComponent,
    CategoryListComponent,
    FormatComponent,
    FormatListComponent,
    FormatAddComponent,
    FormatEditComponent,
    PublisherComponent,
    PublisherAddComponent,
    PublisherListComponent,
    PublisherEditComponent,
    CollectionComponent,
    CollectionListComponent,
    CollectionAddComponent,
    CollectionEditComponent,
    CollectionUploadComponent,
    BorrowComponent,
    AuditComponent,
    AuditListComponent,
    ReturnComponent,
    ReturnListComponent,
    TransactionHistoryComponent,
    TransactionHistoryUploadComponent,
    TransactionHistoryListComponent,
    SettingRuleComponent,
    SettingRuleListComponent,
    SettingRuleAddOrEditComponent,
  ],
  imports: [
    LibraryRoutingModule,
    RouterModule,
    NbCardModule,
    NbButtonModule,
    NbInputModule,
    NbSelectModule,
    ReactiveFormsModule,
    NgxDatatableModule,
    NbFormFieldModule,
    NbIconModule,
    CommonModule,
    NbOptionModule,
    NbAlertModule,
    TranslateModule,
    DirectiveModule,
    NgSelectModule,
    NbAutocompleteModule,
    FormsModule,
    NbSpinnerModule,
    SweetAlert2Module,
    SchoolLocationModule,
    SelectLibraryLocationsModule,
    SchoolLevelAndLocationFilteredModule,
    NbDatepickerModule,
    SelectUserLibraryModule,
    NbDateFnsDateModule.forChild({
      parseOptions: { useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true },
      formatOptions: { useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true },
    }),
    AcademicYearModule,
    SchoolLevelAndLocationFilteredModule,
    SelectLibraryRoleModule,
  ],
  providers: [LibraryService, FileService],
})
export class LibraryModule {}
