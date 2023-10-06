import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LibraryComponent } from './library.component';
import { CategoryComponent } from './category/category.component';
import { CategoryListComponent } from './category/category-list/category-list.component';
import { CategoryEditComponent } from './category/category-edit/category-edit.component';
import { CategoryAddComponent } from './category/category-add/category-add.component';
import { LocationAddComponent } from './location/location-add/location-add.component';
import { LocationEditComponent } from './location/location-edit/location-edit.component';
import { LocationListComponent } from './location/location-list/location-list.component';
import { LocationComponent } from './location/location.component';
import { FormatComponent } from './format/format.component';
import { FormatListComponent } from './format/format-list/format-list.component';
import { FormatEditComponent } from './format/format-edit/format-edit.component';
import { FormatAddComponent } from './format/format-add/format-add.component';
import { PublisherComponent } from './publisher/publisher.component';
import { PublisherAddComponent } from './publisher/publisher-add/publisher-add.component';
import { PublisherListComponent } from './publisher/publisher-list/publisher-list.component';
import { PublisherEditComponent } from './publisher/publisher-edit/publisher-edit.component';
import { CollectionComponent } from './collection/collection.component';
import { CollectionListComponent } from './collection/collection-list/collection-list.component';
import { CollectionEditComponent } from './collection/collection-edit/collection-edit.component';
import { CollectionAddComponent } from './collection/collection-add/collection-add.component';
import { CollectionUploadComponent } from './collection/collection-upload/collection-upload.component';
import {BorrowComponent} from './borrow/borrow.component';
import {AuditComponent} from './audit/audit.component';
import {AuditListComponent} from './audit/audit-list/audit-list.component';
import {ReturnComponent} from './return/return.component';
import {ReturnListComponent} from './return/return-list/return-list.component';
import {TransactionHistoryComponent} from './transaction-history/transaction-history.component';
import {
  TransactionHistoryUploadComponent,
} from './transaction-history/transaction-history-upload/transaction-history-upload.component';
import {
  TransactionHistoryListComponent,
} from './transaction-history/transaction-history-list/transaction-history-list.component';
import {SettingRuleComponent} from './setting-rule/setting-rule.component';
import {SettingRuleListComponent} from './setting-rule/setting-rule-list/setting-rule-list.component';
import {
  SettingRuleAddOrEditComponent,
} from './setting-rule/setting-rule-add-or-edit/setting-rule-add-or-edit.component';

const routes: Routes = [
  {
    path: '',
    component: LibraryComponent,
    data: {
      breadcrumb: {
        label: 'other.library_location.library',
        info: 'book-open-outline',
      },
    },
    children: [
      {
        path: 'category',
        component: CategoryComponent,
        children: [
          {
            path: '',
            component: CategoryListComponent,
            data: {
              breadcrumb: {
                label: 'Category',
              },
            },
          },
          {
            path: ':categoryId/edit',
            component: CategoryEditComponent,
            data: {
              breadcrumb: {
                label: 'Edit Category',
                info: 'edit-outline',
              },
            },
          },
          {
            path: 'add',
            component: CategoryAddComponent,
            data: {
              breadcrumb: {
                label: 'Add Category',
                info: 'plus-outline',
              },
            },
          },
        ],
      },
      {
        path: 'format',
        component: FormatComponent,
        children: [
          {
            path: '',
            component: FormatListComponent,
            data: {
              breadcrumb: {
                label: 'menu.library.format',
              },
            },
          },
          {
            path: ':format_id/edit',
            component: FormatEditComponent,
            data: {
              breadcrumb: {
                label: 'Edit Component',
                info: 'edit-outline',
              },
            },
          },
          {
            path: 'add',
            component: FormatAddComponent,
            data: {
              breadcrumb: {
                label: 'Add Component',
                info: 'plus-outline',
              },
            },
          },
        ],
      },
      {
        path: 'publisher',
        component: PublisherComponent,
        children: [
          {
            path: '',
            component: PublisherListComponent,
            data: {
              breadcrumb: {
                label: 'menu.library.publisher',
              },
            },
          },
          {
            path: ':publisher_id/edit',
            component: PublisherEditComponent,
            data: {
              breadcrumb: {
                label: 'Edit Component Publisher',
                info: 'edit-outline',
              },
            },
          },
          {
            path: 'add',
            component: PublisherAddComponent,
            data: {
              breadcrumb: {
                label: 'Add Component Publisher',
                info: 'plus-outline',
              },
            },
          },
        ],
      },
      {
        path: 'location',
        component: LocationComponent,
        children: [
          {
            path: '',
            component: LocationListComponent,
            data: {
              breadcrumb: {
                label: 'other.library_location.location',
                info: 'map-outline',
              },
            },
          },
          {
            path: 'add',
            component: LocationAddComponent,
            data: {
              breadcrumb: {
                label: 'main.add',
              },
            },
          },
          {
            path: ':location_id/edit',
            component: LocationEditComponent,
            data: {
              breadcrumb: {
                label: 'main.edit',
              },
            },
          },
        ],
      },
      {
        path: 'collection',
        component: CollectionComponent,
        children: [
          {
            path: '',
            component: CollectionListComponent,
            data: {
              breadcrumb: {
                label: 'menu.library.collection',
              },
            },
          },
          {
            path: ':collection_id/edit',
            component: CollectionEditComponent,
            data: {
              breadcrumb: {
                label: 'Edit Component Collection',
                info: 'edit-outline',
              },
            },
          },
          {
            path: 'add',
            component: CollectionAddComponent,
            data: {
              breadcrumb: {
                label: 'Add Component Collection',
                info: 'plus-outline',
              },
            },
          },
          {
            path: 'upload',
            component: CollectionUploadComponent,
            data: {
              breadcrumb: {
                label: 'Upload Component Collection',
                info: 'plus-outline',
              },
            },
          },
        ],
      },
      {
        path: 'borrow',
        component: BorrowComponent,
        data: {
          breadcrumb: {
            label: 'menu.library.borrow',
          },
        },
      },
      {
        path: 'audit',
        component: AuditComponent,
        children: [
          {
            path: '',
            component: AuditListComponent,
            data: {
              breadcrumb: {
                label: 'menu.library.audit',
              },
            },
          },
        ],
      },
      {
        path: 'return',
        component: ReturnComponent,
        children: [
          {
            path: '',
            component: ReturnListComponent,
            data: {
              breadcrumb: {
                label: 'menu.library.return',
              },
            },
          },
        ],
      },
      {
        path: 'transaction-history',
        component: TransactionHistoryComponent,
        children: [
          {
            path: '',
            component: TransactionHistoryListComponent,
            data: {
              breadcrumb: {
                label: 'menu.library.transaction_history',
              },
            },
          },
          {
            path: 'upload-transaction-history',
            component: TransactionHistoryUploadComponent,
            data: {
              breadcrumb: {
                label: 'other.library_data.library_transaction_history.upload_transaction_history',
              },
            },
          },
        ],
      },
      {
        path: 'setting-rule',
        component: SettingRuleComponent,
        children: [
          {
            path: '',
            component: SettingRuleListComponent,
            data: {
              breadcrumb: {
                label: 'menu.library.setting_rule',
              },
            },
          },
          {
            path: 'add-or-edit',
            component: SettingRuleAddOrEditComponent,
            data: {
              breadcrumb: {
                label: 'other.library_data.library_setting_rule.add_or_edit_rule',
                info: 'edit-outline',
              },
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
export class LibraryRoutingModule {}
