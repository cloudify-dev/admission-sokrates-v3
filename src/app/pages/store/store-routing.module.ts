import {NgModule} from '@angular/core';
import {Routes, RouterModule} from '@angular/router';
import { StoreComponent } from './store.component';
import {MasterStoreComponent} from './master-store/master-store.component';
import {BookComponent} from './master-store/book/book.component';
import {BookAddDataComponent} from './master-store/book/book-add-data/book-add-data.component';
import {
  BookAddFromExistingComponent,
} from './master-store/book/book-add-from-existing/book-add-from-existing.component';
import {BookEditComponent} from './master-store/book/book-edit/book-edit.component';
import {BookListComponent} from './master-store/book/book-list/book-list.component';
import {UniformComponent} from './master-store/uniform/uniform.component';
import {UniformListComponent} from './master-store/uniform/uniform-list/uniform-list.component';
import {UniformAddDataComponent} from './master-store/uniform/uniform-add-data/uniform-add-data.component';
import {UniformEditComponent} from './master-store/uniform/uniform-edit/uniform-edit.component';
import {StationeryListComponent} from './master-store/stationery/stationery-list/stationery-list.component';
import {StationeryComponent} from './master-store/stationery/stationery.component';
import {StationeryAddDataComponent} from './master-store/stationery/stationery-add-data/stationery-add-data.component';
import {StationeryEditComponent} from './master-store/stationery/stationery-edit/stationery-edit.component';
import {OthersComponent} from './master-store/others/others.component';
import {OthersListComponent} from './master-store/others/others-list/others-list.component';
import {OthersAddDataComponent} from './master-store/others/others-add-data/others-add-data.component';
import {OthersEditComponent} from './master-store/others/others-edit/others-edit.component';
import {SchoolStoreProductComponent} from './school-store/product/school-store-product.component';
import {SchoolStoreComponent} from './school-store/school-store.component';
import {SchoolStoreCartComponent} from './school-store/cart/school-store-cart.component';
import {SchoolStoreBookComponent} from './school-store/product/book/school-store-book.component';
import {SchoolStoreUniformComponent} from './school-store/product/uniform/school-store-uniform.component';
import {SchoolStoreStationeryComponent} from './school-store/product/stationery/school-store-stationery.component';
import {SchoolStoreOtherProductComponent} from './school-store/product/other-product/school-store-other-product.component';
import {ItemApprovalComponent} from './item-approval/item-approval.component';
import {ItemApprovalBookComponent} from './item-approval/book/item-approval-book.component';
import {ItemApprovalBookListComponent} from './item-approval/book/book-list/item-approval-book-list.component';
import {ItemApprovalUniformListComponent} from './item-approval/uniform/uniform-list/item-approval-uniform-list.component';
import {ItemApprovalUniformComponent} from './item-approval/uniform/item-approval-uniform.component';
import {ItemApprovalStationeryListComponent} from './item-approval/stationery/stationery-list/item-approval-stationery-list.component';
import {ItemApprovalStationeryComponent} from './item-approval/stationery/item-approval-stationery.component';
import {ItemApprovalOthersComponent} from './item-approval/others/item-approval-others.component';
import {ItemApprovalOthersListComponent} from './item-approval/others/others-list/item-approval-others-list.component';

const routes: Routes = [
  {
    path: '',
    component: StoreComponent,
    data: {
      breadcrumb: {
      label: 'menu.store.store',
        disable: true, // skip klo buat ngilangin breadcrumbnya
        info: 'shopping-cart-outline',
    }},
    children: [
      {
        path: 'master-store',
        component: MasterStoreComponent,
        data: {
          breadcrumb: {
            label: 'menu.store.master_store',
            disable: true,
            info: 'shopping-cart-outline',
          },
        },
        children: [
          {
            path: 'book',
            component: BookComponent,
            children: [
              {
                path: '',
                component: BookListComponent,
                data: {
                  breadcrumb: {
                    label: 'other.store.master_store.book.book',
                    info: 'book-open-outline',
                  },
                },
              },
              {
                path: 'book-add',
                component: BookAddDataComponent,
                data: {
                  breadcrumb: {
                    label: 'other.store.master_store.book.add_book',
                    info: 'plus-outline',
                  },
                },
              },
              {
                path: 'book-add-existing',
                component: BookAddFromExistingComponent,
                data: {
                  breadcrumb: {
                    label: 'other.store.master_store.book.add_book_existing',
                    info: 'copy-outline',
                  },
                },
              },
              {
                path: ':book_id/book-edit',
                component: BookEditComponent,
                data: {
                  breadcrumb: {
                    label: 'other.store.master_store.book.edit_book',
                    info: 'edit-outline',
                  },
                },
              },
            ],
          },
          {
            path: 'uniform',
            component: UniformComponent,
            children: [
              {
                path: '',
                component: UniformListComponent,
                data: {
                  breadcrumb: {
                    label: 'other.store.master_store.uniform.uniform',
                    info: 'people-outline',
                  },
                },
              },
              {
                path: 'uniform-add',
                component: UniformAddDataComponent,
                data: {
                  breadcrumb: {
                    label: 'other.store.master_store.uniform.add_uniform',
                    info: 'plus-outline',
                  },
                },
              },
              {
                path: ':uniform_id/uniform-edit',
                component: UniformEditComponent,
                data: {
                  breadcrumb: {
                    label: 'other.store.master_store.uniform.edit_uniform',
                    info: 'edit-outline',
                  },
                },
              },
            ],
          },
          {
            path: 'stationery',
            component: StationeryComponent,
            children: [
              {
                path: '',
                component: StationeryListComponent,
                data: {
                  breadcrumb: {
                    label: 'other.store.master_store.stationery.stationery',
                    info: 'clipboard-outline',
                  },
                },
              },
              {
                path: 'stationery-add',
                component: StationeryAddDataComponent,
                data: {
                  breadcrumb: {
                    label: 'other.store.master_store.stationery.add_stationery',
                    info: 'plus-outline',
                  },
                },
              },
              {
                path: ':stationery_id/stationery-edit',
                component: StationeryEditComponent,
                data: {
                  breadcrumb: {
                    label: 'other.store.master_store.stationery.edit_stationery',
                    info: 'edit-outline',
                  },
                },
              },
            ],
          },
          {
            path: 'others',
            component: OthersComponent,
            children: [
              {
                path: '',
                component: OthersListComponent,
                data: {
                  breadcrumb: {
                    label: 'other.store.master_store.other_product.other',
                    info: 'shopping-cart-outline',
                  },
                },
              },
              {
                path: 'others-add',
                component: OthersAddDataComponent,
                data: {
                  breadcrumb: {
                    label: 'other.store.master_store.other_product.add_others',
                    info: 'plus-outline',
                  },
                },
              },
              {
                path: ':other_product_id/others-edit',
                component: OthersEditComponent,
                data: {
                  breadcrumb: {
                    label: 'other.store.master_store.other_product.edit_others',
                    info: 'edit-outline',
                  },
                },
              },
            ],
          },
        ],
      },
      {
        path: 'school-store',
        component: SchoolStoreComponent,
        data: {
          breadcrumb: {
            label: 'menu.store.school_store.school_store',
            disable: true,
          },
        },
         children: [
          {
            path: 'product',
            component: SchoolStoreProductComponent,
            data: {
              breadcrumb: {
                label: 'menu.store.school_store.product_breadcrumb',
              },
            },
          },
          {
            path: 'book',
            component: SchoolStoreBookComponent,
          },
          {
            path: 'uniform',
            component: SchoolStoreUniformComponent,
          },
          {
            path: 'stationery',
            component: SchoolStoreStationeryComponent,
          },
          {
            path: 'other-product',
            component: SchoolStoreOtherProductComponent,
          },
          {
            path: 'cart',
            component: SchoolStoreCartComponent,
            data: {
              breadcrumb: {
                label: 'menu.store.school_store.cart_breadcrumb',
                info: 'shopping-cart-outline',
              },
            },
          },
        ],
      },
      {
        path: 'item-approval',
        component: ItemApprovalComponent,
        data: {
          breadcrumb: {
            label: 'menu.store.master_store.master_store',
            disable: true,
          },
        },
        children: [
          {
            path: 'book',
            component: ItemApprovalBookComponent,
            children: [
              {
                path: '',
                component: ItemApprovalBookListComponent,
                data: {
                  breadcrumb: {
                    label: 'menu.store.master_store.book.book',
                  },
                },
              },
            ],
          },
          {
            path: 'uniform',
            component: ItemApprovalUniformComponent,
            children: [
              {
                path: '',
                component: ItemApprovalUniformListComponent,
                data: {
                  breadcrumb: {
                    label: 'menu.store.master_store.uniform.uniform',
                  },
                },
              },
            ],
          },
          {
            path: 'stationery',
            component: ItemApprovalStationeryComponent,
            children: [
              {
                path: '',
                component: ItemApprovalStationeryListComponent,
                data: {
                  breadcrumb: {
                    label: 'menu.store.master_store.stationery.stationery',
                  },
                },
              },
            ],
          },
          {
            path: 'others',
            component: ItemApprovalOthersComponent,
            children: [
              {
                path: '',
                component: ItemApprovalOthersListComponent,
                data: {
                  breadcrumb: {
                    label: 'menu.store.master_store.others.others',
                  },
                },
              },
            ],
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
export class StoreRoutingModule {
}
