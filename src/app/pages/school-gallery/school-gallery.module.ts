import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';
import {
  NbAlertModule,
  NbButtonModule,
  NbCardModule,
  NbFormFieldModule,
  NbIconModule,
  NbInputModule,
  NbOptionModule,
  NbSelectModule,
  NbAutocompleteModule, NbSpinnerModule, NbToggleModule, NbDatepickerModule, NbCheckboxModule,
} from '@nebular/theme';
import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {NgxDatatableModule} from '@swimlane/ngx-datatable';
import {CommonModule} from '@angular/common';
import {TranslateModule} from '@ngx-translate/core';
import {DirectiveModule} from '../../@core/directives/directive.module';
import { NgSelectModule } from '@ng-select/ng-select';
import {GalleryComponent} from './gallery/gallery.component';
import {SchoolGalleryRoutingModule} from './school-gallery-routing.module';
import {SchoolGalleryComponent} from './school-gallery.component';
import {GalleryListComponent} from './gallery/gallery-list/gallery-list.component';
import {GalleryAlbumAddComponent} from './gallery/gallery-album-add/gallery-album-add.component';
import {NgxDropzoneModule} from 'ngx-dropzone';
import {GalleryNewsletterAddComponent} from './gallery/gallery-newsletter-add/gallery-newsletter-add.component';
import {GalleryListExpiredAlbumComponent} from './gallery/gallery-list-expired-album/gallery-list-expired-album.component';
import {GalleryListUnpublishAlbumComponent} from './gallery/gallery-list-unpublish-album/gallery-list-unpublish-album.component';
import {GalleryListExpiredNewsletterComponent} from './gallery/gallery-list-expired-newsletter/gallery-list-expired-newsletter.component';
import {GalleryListUnpublishNewsletterComponent} from './gallery/gallery-list-unpublish-newsletter/gallery-list-unpublish-newsletter.component';
import {GalleryNewsletterEditComponent} from './gallery/gallery-newsletter-edit/gallery-newsletter-edit.component';
import {GalleryAlbumEditComponent} from './gallery/gallery-album-edit/gallery-album-edit.component';
import {SchoolGalleryService} from '../../@core/api/school-gallery.service';
import {NbDateFnsDateModule} from '@nebular/date-fns';
import {ImageCropperModule} from 'ngx-image-cropper';
import {FileService} from '../../@core/utils/file.service';
import {SchoolLevelAndLocationFilteredModule} from '../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module';
import {YearLevelModule} from '../../@theme/components/select-options/year-level/year-level.module';
import {NewslettersComponent} from './newsletters/newsletters.component';
import {PhotosComponent} from './photos/photos.component';
import {NewsletterListComponent} from './newsletters/newsletter-list/newsletter-list.component';
import {AlbumListComponent} from './photos/album-list/album-list.component';
import {AlbumViewComponent} from './photos/album-view/album-view.component';
import {YearLevelFilteredModule} from '../../@theme/components/select-options/year-level-filtered/year-level-filtered.module';
import {YearLevelFilteredGroupBySchoolLevelModule} from '../../@theme/components/select-options/year-level-filtered-group-by-school-level/year-level-filtered-group-by-school-level.module';


@NgModule({
  declarations: [
    SchoolGalleryComponent,
    GalleryComponent,
    GalleryListComponent,
    GalleryAlbumAddComponent,
    GalleryNewsletterAddComponent,
    GalleryListExpiredAlbumComponent,
    GalleryListUnpublishAlbumComponent,
    GalleryListExpiredNewsletterComponent,
    GalleryListUnpublishNewsletterComponent,
    GalleryNewsletterEditComponent,
    GalleryAlbumEditComponent,
    NewslettersComponent,
    PhotosComponent,
    NewsletterListComponent,
    AlbumListComponent,
    AlbumViewComponent,
  ],
  imports: [
    SchoolGalleryRoutingModule,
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
    NbToggleModule,
    NgxDropzoneModule,
    NbDateFnsDateModule.forChild({
      parseOptions: {useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true},
      formatOptions: {useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true},
    }),
    NbDatepickerModule,
    ImageCropperModule,
    SchoolLevelAndLocationFilteredModule,
    YearLevelModule,
    YearLevelFilteredModule,
    YearLevelFilteredGroupBySchoolLevelModule,
    NbCheckboxModule,
  ],
  providers: [
    SchoolGalleryService,
    FileService,
  ],
})
export class SchoolGalleryModule {
}
