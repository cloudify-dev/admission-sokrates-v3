import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AuthRoutingModule } from './auth-routing.module';
import { AuthComponent } from './auth.component';
import { LoginComponent } from './login/login.component';
import {
  NbButtonModule,
  NbCardModule,
  NbFormFieldModule,
  NbIconModule,
  NbInputModule,
  NbLayoutModule,
  NbSpinnerModule,
} from '@nebular/theme';
import { TenantService } from '../@core/api/tenant.service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { LoginGuard } from '../@core/guards/login.guard';
import { SelectBatchModule } from '../@core/components/select-batch/select-batch.module';
import { SchoolLevelAndLocationFilteredModule } from '../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module';
import { NgSelectModule } from '@ng-select/ng-select';
import { Title } from '@angular/platform-browser';
import { TranslateModule } from '@ngx-translate/core';
import { SelectBatchAuthlessModule } from '../@core/components/select-batch-authless/select-batch-authless.module';
import { SelectSchoolLevelRelationAuthlessV2Module } from '../@core/components/select-school-level-relation-authless-v2/select-school-level-relation-authless-v2.module';
import { SelectYearLevelBatchQuotaAuthlessModule } from '../@core/components/select-year-level-batch-quota-authless/select-year-level-batch-quota-authless.module';
import { NgOtpInputModule } from 'ng-otp-input';
import { ResetPasswordComponent } from './reset-password/reset-password.component';

@NgModule({
  declarations: [AuthComponent, LoginComponent, ResetPasswordComponent],
  imports: [
    CommonModule,
    AuthRoutingModule,
    NbLayoutModule,
    NbCardModule,
    NbSpinnerModule,
    FormsModule,
    NbIconModule,
    ReactiveFormsModule,
    NbInputModule,
    NbFormFieldModule,
    NbButtonModule,
    SelectBatchModule,
    SchoolLevelAndLocationFilteredModule,
    NgSelectModule,
    NgOtpInputModule,
    TranslateModule,
    SelectBatchAuthlessModule,
    SelectSchoolLevelRelationAuthlessV2Module,
    SelectYearLevelBatchQuotaAuthlessModule,
  ],
  providers: [TenantService, LoginGuard, Title],
})
export class AuthModule {}
