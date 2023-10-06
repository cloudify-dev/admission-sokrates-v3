import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {SchoolGalleryFilteredListComponent} from './school-gallery-filtered-list.component';


@NgModule({
  declarations: [
    SchoolGalleryFilteredListComponent,
  ],
  imports: [
    CommonModule,
  ],
  exports: [
    SchoolGalleryFilteredListComponent,
  ],
})
export class SchoolGalleryFilteredListModule {
}
