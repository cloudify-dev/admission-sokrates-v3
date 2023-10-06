import {SweetAlert2Module} from '@sweetalert2/ngx-sweetalert2';
import {StoreRoutingModule} from './store-routing.module';
import {
    NbAlertModule,
    NbButtonModule,
    NbCardModule,
    NbFormFieldModule,
    NbIconModule,
    NbInputModule,
    NbOptionModule,
    NbSelectModule,
    NbAutocompleteModule,
    NbSpinnerModule,
    NbToggleModule,
    NbRouteTabsetModule,
    NbDatepickerModule,
    NbCheckboxModule,
    NbAccordionModule,
} from '@nebular/theme';
import {NgModule} from '@angular/core';
import {StoreComponent} from './store.component';
import {RouterModule} from '@angular/router';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {NgxDatatableModule} from '@swimlane/ngx-datatable';
import {CommonModule, CurrencyPipe} from '@angular/common';
import {TranslateModule} from '@ngx-translate/core';
import {NgSelectModule} from '@ng-select/ng-select';
import {MasterStoreComponent} from './master-store/master-store.component';
import {DirectiveModule} from '../../@core/directives/directive.module';
import {AcademicYearModule} from '../../@theme/components/select-options/academic-year/academic-year.module';
import {
  SchoolLevelAndLocationFilteredModule,
} from '../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module';
import {
  YearLevelFilteredModule,
} from '../../@theme/components/select-options/year-level-filtered/year-level-filtered.module';
import {SubjectModule} from '../../@theme/components/select-options/subject/subject.module';
import {BookComponent} from './master-store/book/book.component';
import {UniformComponent} from './master-store/uniform/uniform.component';
import {StationeryComponent} from './master-store/stationery/stationery.component';
import {OthersComponent} from './master-store/others/others.component';
import {BookAddDataComponent} from './master-store/book/book-add-data/book-add-data.component';
import {
  BookAddFromExistingComponent,
} from './master-store/book/book-add-from-existing/book-add-from-existing.component';
import {BookEditComponent} from './master-store/book/book-edit/book-edit.component';
import {OthersAddDataComponent} from './master-store/others/others-add-data/others-add-data.component';
import {OthersEditComponent} from './master-store/others/others-edit/others-edit.component';
import {StationeryAddDataComponent} from './master-store/stationery/stationery-add-data/stationery-add-data.component';
import {StationeryEditComponent} from './master-store/stationery/stationery-edit/stationery-edit.component';
import {UniformAddDataComponent} from './master-store/uniform/uniform-add-data/uniform-add-data.component';
import {UniformEditComponent} from './master-store/uniform/uniform-edit/uniform-edit.component';
import {BookListComponent} from './master-store/book/book-list/book-list.component';
import {OthersListComponent} from './master-store/others/others-list/others-list.component';
import {StationeryListComponent} from './master-store/stationery/stationery-list/stationery-list.component';
import {UniformListComponent} from './master-store/uniform/uniform-list/uniform-list.component';
import {StoreService} from '../../@core/api/store.service';
import {AcademicService} from '../../@core/api/academic.service';
import {
  SelectStoreStationeryTypeModule,
} from '../../@core/components/select-store-stationery-type/select-store-stationery-type.module';
import {FileService} from '../../@core/utils/file.service';
import {
  SelectStoreUniformTypeModule,
} from '../../@core/components/select-store-uniform-type/select-store-uniform-type.module';
import {SchoolStoreComponent} from './school-store/school-store.component';
import {SchoolStoreProductComponent} from './school-store/product/school-store-product.component';
import {SchoolStoreBookComponent} from './school-store/product/book/school-store-book.component';
import {SchoolStoreUniformComponent} from './school-store/product/uniform/school-store-uniform.component';
import {SchoolStoreStationeryComponent} from './school-store/product/stationery/school-store-stationery.component';
import {SchoolStoreOtherProductComponent} from './school-store/product/other-product/school-store-other-product.component';
import {SchoolStoreCartComponent} from './school-store/cart/school-store-cart.component';
import {ItemApprovalComponent} from './item-approval/item-approval.component';
import {ItemApprovalBookListComponent} from './item-approval/book/book-list/item-approval-book-list.component';
import {ItemApprovalBookComponent} from './item-approval/book/item-approval-book.component';
import {ItemApprovalUniformComponent} from './item-approval/uniform/item-approval-uniform.component';
import {ItemApprovalUniformListComponent} from './item-approval/uniform/uniform-list/item-approval-uniform-list.component';
import {ItemApprovalStationeryComponent} from './item-approval/stationery/item-approval-stationery.component';
import {ItemApprovalStationeryListComponent} from './item-approval/stationery/stationery-list/item-approval-stationery-list.component';
import {ItemApprovalOthersComponent} from './item-approval/others/item-approval-others.component';
import {ItemApprovalOthersListComponent} from './item-approval/others/others-list/item-approval-others-list.component';

@NgModule({
  declarations: [
    StoreComponent,
    MasterStoreComponent,
    BookComponent,
    UniformComponent,
    StationeryComponent,
    OthersComponent,
    BookAddDataComponent,
    BookAddFromExistingComponent,
    BookEditComponent,
    OthersAddDataComponent,
    OthersEditComponent,
    StationeryAddDataComponent,
    StationeryEditComponent,
    UniformAddDataComponent,
    UniformEditComponent,
    BookListComponent,
    OthersListComponent,
    StationeryListComponent,
    UniformListComponent,
    SchoolStoreComponent,
    SchoolStoreProductComponent,
    SchoolStoreBookComponent,
    SchoolStoreUniformComponent,
    SchoolStoreStationeryComponent,
    SchoolStoreOtherProductComponent,
    SchoolStoreCartComponent,
    ItemApprovalComponent,
    ItemApprovalBookComponent,
    ItemApprovalBookListComponent,
    ItemApprovalUniformComponent,
    ItemApprovalUniformListComponent,
    ItemApprovalStationeryComponent,
    ItemApprovalStationeryListComponent,
    ItemApprovalOthersComponent,
    ItemApprovalOthersListComponent,
  ],
    imports: [
        StoreRoutingModule,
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
        AcademicYearModule,
        SchoolLevelAndLocationFilteredModule,
        YearLevelFilteredModule,
        SubjectModule,
        NbToggleModule,
        NbRouteTabsetModule,
        NbDatepickerModule,
        SelectStoreStationeryTypeModule,
        SelectStoreUniformTypeModule,
        NbCheckboxModule,
        NbAccordionModule,
    ],
  providers: [
    StoreService,
    AcademicService,
    CurrencyPipe,
    FileService,
  ],
})
export class StoreModule {
}
