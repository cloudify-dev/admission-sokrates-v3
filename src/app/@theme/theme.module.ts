import {ModuleWithProviders, NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {
  NbActionsModule,
  NbLayoutModule,
  NbMenuModule,
  NbSearchModule,
  NbSidebarModule,
  NbUserModule,
  NbContextMenuModule,
  NbButtonModule,
  NbSelectModule,
  NbIconModule,
  NbThemeModule,
  NbCardModule,
  NbInputModule,
  NbFormFieldModule,
  NbSpinnerModule,
  NbAlertModule,
  NbPopoverModule,
  NbTabsetModule,
} from '@nebular/theme';
import {NbEvaIconsModule} from '@nebular/eva-icons';

import {
  FooterComponent,
  HeaderComponent,
  SearchInputComponent,
} from './components';
import {
  CapitalizePipe,
  PluralPipe,
  RoundPipe,
  TimingPipe,
  NumberWithCommasPipe,
} from './pipes';
import {
  OneColumnLayoutComponent,
  ThreeColumnsLayoutComponent,
  TwoColumnsLayoutComponent,
} from './layouts';
import {BreadcrumbModule} from 'xng-breadcrumb';
import {TranslateModule} from '@ngx-translate/core';
import {FormsModule} from '@angular/forms';
import { StatusLoadingComponent } from './components/status-loading/status-loading.component';
import { PaginationComponent } from './components/pagination/pagination.component';
import { SortableColumnDirective } from './directives/sortable-column.directive';
import {NgxDatatableModule} from '@swimlane/ngx-datatable';
import {NgSelectModule} from '@ng-select/ng-select';
import {RouterModule} from '@angular/router';
import { NotificationComponent } from './components/notification/notification.component';
import { MessageComponent } from './components/message/message.component';
import { AdmissionCandidatePaymentDetailModule } from '../@core/components/admission-candidate-payment-detail/admission-candidate-payment-detail.module';

const NB_MODULES = [
  NbLayoutModule,
  NbMenuModule,
  NbUserModule,
  NbActionsModule,
  NbSearchModule,
  NbSidebarModule,
  NbContextMenuModule,
  NbButtonModule,
  NbSelectModule,
  NbIconModule,
  NbEvaIconsModule,
];
const COMPONENTS = [
  HeaderComponent,
  FooterComponent,
  SearchInputComponent,
  OneColumnLayoutComponent,
  ThreeColumnsLayoutComponent,
  TwoColumnsLayoutComponent,
  StatusLoadingComponent,
  PaginationComponent,
  SortableColumnDirective,
];
const PIPES = [
  CapitalizePipe,
  PluralPipe,
  RoundPipe,
  TimingPipe,
  NumberWithCommasPipe,
];

@NgModule({
  imports: [
    CommonModule,
    ...NB_MODULES,
    BreadcrumbModule,
    TranslateModule,
    NbCardModule,
    NbInputModule,
    NbFormFieldModule,
    FormsModule,
    NbSpinnerModule,
    NbAlertModule,
    NgxDatatableModule,
    NgSelectModule,
    RouterModule,
    NbPopoverModule,
    NbTabsetModule,
  ],
    exports: [
      CommonModule,
      ...PIPES,
      ...COMPONENTS,
    ],
  declarations: [
    ...COMPONENTS,
    ...PIPES,
    NotificationComponent,
    MessageComponent,
  ],
})
export class ThemeModule {
  static forRoot(): ModuleWithProviders<ThemeModule> {
    return {
      ngModule: ThemeModule,
      providers: [
        ...NbThemeModule.forRoot(
          {
            name: 'default',
          },
        ).providers,
      ],
    };
  }
}
