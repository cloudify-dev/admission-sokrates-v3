import {NgModule} from '@angular/core';
import {Routes, RouterModule} from '@angular/router';
import {SchoolGalleryComponent} from './school-gallery.component';
import {GalleryAlbumAddComponent} from './gallery/gallery-album-add/gallery-album-add.component';
import {GalleryNewsletterAddComponent} from './gallery/gallery-newsletter-add/gallery-newsletter-add.component';
import {GalleryListComponent} from './gallery/gallery-list/gallery-list.component';
import {GalleryComponent} from './gallery/gallery.component';
import {GalleryListExpiredAlbumComponent} from './gallery/gallery-list-expired-album/gallery-list-expired-album.component';
import {GalleryListUnpublishAlbumComponent} from './gallery/gallery-list-unpublish-album/gallery-list-unpublish-album.component';
import {GalleryListUnpublishNewsletterComponent} from './gallery/gallery-list-unpublish-newsletter/gallery-list-unpublish-newsletter.component';
import {GalleryListExpiredNewsletterComponent} from './gallery/gallery-list-expired-newsletter/gallery-list-expired-newsletter.component';
import {GalleryNewsletterEditComponent} from './gallery/gallery-newsletter-edit/gallery-newsletter-edit.component';
import {GalleryAlbumEditComponent} from './gallery/gallery-album-edit/gallery-album-edit.component';
import {PhotosComponent} from './photos/photos.component';
import {NewslettersComponent} from './newsletters/newsletters.component';
import {AlbumListComponent} from './photos/album-list/album-list.component';
import {NewsletterListComponent} from './newsletters/newsletter-list/newsletter-list.component';
import {AlbumViewComponent} from './photos/album-view/album-view.component';


const routes: Routes = [
  {
    path: '',
    component: SchoolGalleryComponent,
    data: {
      breadcrumb: {
        label: 'menu.school_gallery.school_gallery',
        info: 'image-outline',
        disable: true,
      }},
    children: [
      {
        path: 'gallery',
        component: GalleryComponent,
        children: [
          {
            path: '',
            component: GalleryListComponent,
            data: {
              breadcrumb: {
                label: 'menu.school_gallery.gallery',
                info: 'image-outline',
              },
            },
          },
          {
            path: 'add-album',
            component: GalleryAlbumAddComponent,
            data: {
              breadcrumb: {
                label: 'menu.school_gallery.add_album.add_album',
                info: 'plus-outline',
              }},
          },
          {
            path: 'add-newsletter',
            component: GalleryNewsletterAddComponent,
            data: {
              breadcrumb: {
                label: 'menu.school_gallery.add_newsletter.add_newsletter',
                info: 'plus-outline',
              }},
          },
          {
            path: 'edit-album/:album_id',
            component: GalleryAlbumEditComponent,
            data: {
              breadcrumb: {
                label: 'menu.school_gallery.edit_album',
                info: 'plus-outline',
              }},
          },
          {
            path: 'edit-newsletter/:newsletter_id',
            component: GalleryNewsletterEditComponent,
            data: {
              breadcrumb: {
                label: 'menu.school_gallery.edit_newsletter',
                info: 'plus-outline',
              }},
          },
          {
            path: 'expired-album',
            component: GalleryListExpiredAlbumComponent,
            data: {
              breadcrumb: {
                label: 'menu.school_gallery.expired_album',
              }},
          },
          {
            path: 'unpublish-album',
            component: GalleryListUnpublishAlbumComponent,
            data: {
              breadcrumb: {
                label: 'menu.school_gallery.unpublish_album',
              }},
          },
          {
            path: 'unpublish-newsletter',
            component: GalleryListUnpublishNewsletterComponent,
            data: {
              breadcrumb: {
                label: 'menu.school_gallery.unpublish_newsletter',
              }},
          },
          {
            path: 'expired-newsletter',
            component: GalleryListExpiredNewsletterComponent,
            data: {
              breadcrumb: {
                label: 'menu.school_gallery.expired_newsletter',
              }},
          },
        ],
      },
      {
        path: 'photos',
        component: PhotosComponent,
        children: [
          {
            path: '',
            component: AlbumListComponent,
            data: {
              breadcrumb: 'Photos',
            },
          },
          {
            path: 'album/:album_id',
            component: AlbumViewComponent,
            data: {
              breadcrumb: {
                label: 'menu.school_gallery.gallery',
                info: 'image-outline',
              },
            },
          },
        ],
      },
      {
        path: 'newsletters',
        component: NewslettersComponent,
        children: [
          {
            path: '',
            component: NewsletterListComponent,
            data: {
              breadcrumb: 'Newsletter',
            },
          },
        ],
      },
    ],
  },
];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SchoolGalleryRoutingModule {
}
