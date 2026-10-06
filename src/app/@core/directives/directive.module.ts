import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ColumnHideMobileDirective } from './column-hide-mobile.directive';
import { ColumnHideDesktopDirective } from './column-hide-desktop.directive';
import { AfterIfDirective } from './after-if.directive';
import { RegistrationTiersDirective } from './registration-tiers.directive';
import { InvalidFormFocusDirective } from './invalid-form-focus.directive';
import { ParentConditionalRequirementsDirective } from './parent-conditional-requirements.directive';


@NgModule({
  declarations: [
    ColumnHideMobileDirective,
    ColumnHideDesktopDirective,
    AfterIfDirective,
    RegistrationTiersDirective,
    InvalidFormFocusDirective,
    ParentConditionalRequirementsDirective,
  ],
  imports: [
    CommonModule,
  ],
  exports: [
    ColumnHideDesktopDirective,
    ColumnHideMobileDirective,
    AfterIfDirective,
    RegistrationTiersDirective,
    InvalidFormFocusDirective,
    ParentConditionalRequirementsDirective,
  ],
})
export class DirectiveModule {
}
