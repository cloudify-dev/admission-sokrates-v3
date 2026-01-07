import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { NgSelectModule } from '@ng-select/ng-select';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';

// Nebular Modules
import {
  NbAlertModule,
  NbButtonModule,
  NbCardModule,
  NbCheckboxModule,
  NbContextMenuModule,
  NbDatepickerModule,
  NbFormFieldModule,
  NbIconModule,
  NbInputModule,
  NbRadioModule,
  NbSearchModule,
  NbSpinnerModule,
  NbStepperModule,
  NbTabsetModule,
  NbTimepickerModule,
  NbToggleModule,
} from '@nebular/theme';

// Sokrates Shared Modules
import { AcademicYearModule } from '../../@theme/components/select-options/academic-year/academic-year.module';
import { AcademicYearCurrentModule } from '../../@theme/components/select-options/academic-year-current/academic-year-current.module';
import { SchoolLevelAndLocationFilteredModule } from '../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module';
import { SchoolLocationModule } from '../../@theme/components/select-options/school-location/school-location.module';
import { NationalityModule } from '../../@theme/components/select-options/nationality/nationality.module';
import { ReligionModule } from '../../@theme/components/select-options/religion/religion.module';
import { SelectProvinceModule } from '../../@theme/components/select-options/select-province/select-province.module';
import { SelectRegencyModule } from '../../@theme/components/select-options/select-regency/select-regency.module';
import { SelectSubdistrictModule } from '../../@theme/components/select-options/select-subdistrict/select-subdistrict.module';
import { SelectVillageModule } from '../../@theme/components/select-options/select-village/select-village.module';

// Directive Module
import { DirectiveModule } from '../../@core/directives/directive.module';

const SHARED_MODULES = [
  CommonModule,
  ReactiveFormsModule,
  FormsModule,
  TranslateModule,
  NgSelectModule,
  NgxDatatableModule,
  SweetAlert2Module,

  // Nebular
  NbAlertModule,
  NbButtonModule,
  NbCardModule,
  NbCheckboxModule,
  NbContextMenuModule,
  NbDatepickerModule,
  NbFormFieldModule,
  NbIconModule,
  NbInputModule,
  NbRadioModule,
  NbSearchModule,
  NbSpinnerModule,
  NbStepperModule,
  NbTabsetModule,
  NbTimepickerModule,
  NbToggleModule,

  // Sokrates
  AcademicYearModule,
  AcademicYearCurrentModule,
  SchoolLevelAndLocationFilteredModule,
  SchoolLocationModule,
  NationalityModule,
  ReligionModule,
  SelectProvinceModule,
  SelectRegencyModule,
  SelectSubdistrictModule,
  SelectVillageModule,
  DirectiveModule,
];

@NgModule({
  imports: [...SHARED_MODULES],
  exports: [...SHARED_MODULES],
})
export class AdmissionSharedModule {}
