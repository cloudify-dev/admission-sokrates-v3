import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ColumnHideMobileDirective } from './column-hide-mobile.directive';
import { ColumnHideDesktopDirective } from './column-hide-desktop.directive';
import { AfterIfDirective } from './after-if.directive';


@NgModule({
  declarations: [
    ColumnHideMobileDirective,
    ColumnHideDesktopDirective,
    AfterIfDirective,
  ],
  imports: [
    CommonModule,
  ],
  exports: [
    ColumnHideDesktopDirective,
    ColumnHideMobileDirective,
    AfterIfDirective,
  ],
})
export class DirectiveModule {
}
