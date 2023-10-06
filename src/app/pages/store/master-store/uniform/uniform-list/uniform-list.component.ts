import {Component, OnInit, ChangeDetectionStrategy, ViewChild, ChangeDetectorRef} from '@angular/core';
import {FormArray, FormControl, FormGroup} from '@angular/forms';
import {PagedData, PageInfo, PageParam} from '../../../../../@core/data/page';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {UniformModel} from '../../../../../@core/data/store-uniform';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {StoreService} from '../../../../../@core/api/store.service';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';
import {debounceTime, map} from 'rxjs/operators';
import {Observable} from 'rxjs';
import {code} from '../../../../../@core/data/code';
import {ApiModel} from '../../../../../@core/data/api';
import {saveAs} from 'file-saver';

@Component({
  selector: 'skr-uniform-list',
  templateUrl: './uniform-list.component.html',
  styleUrls: ['./uniform-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UniformListComponent implements OnInit {

  @ViewChild('tableUniformList') tableUniformList;
  @ViewChild('modalViewUniform') modalViewUniform;

  storeForm: FormGroup;
  modalRef = null;
  uniform: UniformModel;
  error = null;

  pageParam = new PageParam({
    sorts: [
      {prop: 'gender', dir: SortDirection.asc},
      {prop: 'uniform_type', dir: SortDirection.asc},
      {prop: 'product_name', dir: SortDirection.asc},
      {prop: 'status', dir: SortDirection.asc},
    ],
  });

  sortType = SortType;
  rows: Array<UniformModel> = [];
  cache = {};

  uniformList = [];

  schoolLevelIds1 = new FormControl([]);
  schoolLocationIds1 = new FormControl([]);
  statusUniform = new FormControl(null);
  search = new FormControl(null);

  loading = {
    table: 0,
    delete: {},
    get_detail: {},
    modals: false,
    export_excel: false,
    loading: false,
    approve: false,
  };

  subscriber = {
    get_list: null,
    delete: {},
    get_detail: {},
    search: null,
    export_excel: null,
  };

  status_uniform = [
    {
      status: 'Not Submitted',
    },
    {
      status: 'Submitted',
    },
    {
      status: 'Approved',
    },
    {
      status: 'Rejected',
    },
  ];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private storeService: StoreService,
    private ref: ChangeDetectorRef,
    private modal: NgbModal,
  ) { }

  ngOnInit(): void {
    this.getUniformList();
    this.initSearchSubscription();
    this.initForm();
  }

  initForm(): void {
    this.storeForm = new FormGroup({
      school_level_ids: new FormControl([]),
      school_location_ids: new FormControl([]),
      uniform_sizes: new FormArray(
        [
          new FormGroup({
            size: new FormControl('XS'),
            size_in_number: new FormControl(null),
            price: new FormControl(null),
          }),
          new FormGroup({
            size: new FormControl('S'),
            size_in_number: new FormControl(null),
            price: new FormControl(null),
          }),
          new FormGroup({
            size: new FormControl('M'),
            size_in_number: new FormControl(null),
            price: new FormControl(null),
          }),
          new FormGroup({
            size: new FormControl('L'),
            size_in_number: new FormControl(null),
            price: new FormControl(null),
          }),
          new FormGroup({
            size: new FormControl('XL'),
            size_in_number: new FormControl(null),
            price: new FormControl(null),
          }),
          new FormGroup({
            size: new FormControl('2XL'),
            size_in_number: new FormControl(null),
            price: new FormControl(null),
          }),
          new FormGroup({
            size: new FormControl('3XL'),
            size_in_number: new FormControl(null),
            price: new FormControl(null),
          }),
          new FormGroup({
            size: new FormControl('4XL'),
            size_in_number: new FormControl(null),
            price: new FormControl(null),
          }),
          new FormGroup({
            size: new FormControl('5XL'),
            size_in_number: new FormControl(null),
            price: new FormControl(null),
          }),
        ]),
      measurement_categories: new FormArray([]),
      min_sell: new FormControl(null),
      max_sell: new FormControl(null),
      status: new FormControl(null),
    });

    const measurement_categories = this.onGetMeasurementCategories();
    measurement_categories.push(this.onPushMeasurementCategories());
  }

  initSearchSubscription(): void {
    this.subscriber.search = this.search.valueChanges
      .pipe(debounceTime(1000))
      .subscribe(res => {
        this.setPage(null, true);
      });
  }

  setPageSort($event) {
    if (!$event) {
      return;
    }
    // set sorting
    this.pageParam.sorts = $event.sorts;
    // get data & reset page
    this.setPage(null, true);
  }

  setPage(pageInfo: PageInfo = null, reset: boolean = false) {
    if (reset) {
      // reset Page
      pageInfo = this.pageParam.resetPage(this.tableUniformList.pageSize);
      this.rows = [];
      this.cache = {};
    }

    // current page number is determined by last call to setPage
    this.pageParam.fromPageInfo(pageInfo);

    // don't load same data twice
    if (this.cache[this.pageParam.page_number]) {
      return;
    }
    this.cache[this.pageParam.page_number] = true;

    // counter of pages loading
    this.loading.table++;
    this.ref.detectChanges();

    if (this.subscriber.get_list) {
      this.subscriber.get_list.unsubscribe();
    }

    this.subscriber.get_list = this.getUniformList()
      .subscribe(pagedData => {

        if (!pagedData) {
          this.loading.table--;
          this.ref.detectChanges();
          return;
        }

        // update total count
        this.pageParam.total_elements = pagedData.page.total_elements;

        // create array to store data if missing
        if (!this.rows || this.rows.length === 0) {
          // length should be total count
          this.rows = new Array<UniformModel>(pagedData.page.total_elements || 0);
        }

        // calc starting index
        const start = pagedData.page.offset - pagedData.page.size;

        // add new items in correct position
        const rows = [...this.rows];
        // Insert new rows into correct position
        rows.splice(start, pagedData.page.size, ...pagedData.data);
        // Set rows to our new rows for display
        this.rows = rows;

        this.loading.table--;

        // detect changes
        this.ref.detectChanges();
      }, error => {

        this.loading.table--;
      });
  }

  getUniformList(): Observable<PagedData<UniformModel>> {
    return this.storeService.getUniformList({
      ...PageParam.encode(this.pageParam),
      search: this.search.value,
      school_level_ids: this.schoolLevelIds1.value,
      school_location_ids: this.schoolLocationIds1.value,
      status: this.statusUniform.value,
    })
      .pipe(
        map(i => {
          if (i.status) {
            return {
              data: i.data,
              page: {
                offset: i.meta.page.offset,
                size: i.meta.page.size,
                page_number: i.meta.page.page_number,
                total_elements: i.meta.page.total_elements,
              },
            };
          } else {
            this.error = i.message;
            this.toastr.danger(i.message, code.error.error);
          }
        }),
      );
  }

  getUniformDetail(uniformId): void {
    this.loading.get_detail[uniformId] = true;
    this.loading.modals = true;

    const measurement_categories = this.onGetMeasurementCategories();
    measurement_categories.clear();
    measurement_categories.push(this.onPushMeasurementCategories());

    this.storeService.getUniformDetail(uniformId).subscribe((response: ApiModel<UniformModel>) => {
      if (response.status) {
        this.uniform = response.data;
        for (const uniformSize of this.uniform.uniform_sizes) {
          for (let i = 0; i < this.storeForm.get('uniform_sizes').value.length; i++) {
            if (this.storeForm.get('uniform_sizes').value[i].size === uniformSize.size) {
              this.storeForm.get('uniform_sizes').value[i].size = uniformSize.size;
              this.storeForm.get('uniform_sizes').value[i].size_in_number = uniformSize.size_in_number;
              this.storeForm.get('uniform_sizes').value[i].price = uniformSize.price;
              this.storeForm.get('uniform_sizes').value[i].is_checked = true;
            }
          }
        }

        const measurement_category = [];
        let index = 0;
        for (const measurementCategory of this.uniform.measurement_categories) {
          measurement_category[index] = measurementCategory.measurement_category;
          index++;
        }

        const unique_categories = measurement_category.filter((item, numberIndex, arr) => arr.indexOf(item) === numberIndex);
        for (let j = 1; j < unique_categories.length; j++) {
          this.onGetMeasurementCategories().push(this.onPushMeasurementCategories());
        }

        let measureCategoryIndex = 0;
        for (const unique_category of unique_categories) {
          for (const measurementCategory of this.uniform.measurement_categories) {
            for (let j = 0; j < this.storeForm.get('uniform_sizes').value.length; j++) {
              if (measurementCategory.measurement_category === unique_category) {
                this.onGetMeasurementCategories().at(measureCategoryIndex).get('measurement_category').setValue(measurementCategory.measurement_category);
                if (this.storeForm.get('uniform_sizes').value[j].is_checked === true) {
                  if (measurementCategory.size === 'XS') {
                    this.onGetMeasurementCategories().at(measureCategoryIndex).get('uniform_size_measurement_id_XS').setValue(measurementCategory.uniform_size_measurement_id);
                    this.onGetMeasurementCategories().at(measureCategoryIndex).get('measure_size_XS').setValue(measurementCategory.measurement_in_number);
                  }
                  if (measurementCategory.size === 'S') {
                    this.onGetMeasurementCategories().at(measureCategoryIndex).get('uniform_size_measurement_id_S').setValue(measurementCategory.uniform_size_measurement_id);
                    this.onGetMeasurementCategories().at(measureCategoryIndex).get('measure_size_S').setValue(measurementCategory.measurement_in_number);
                  }
                  if (measurementCategory.size === 'M') {
                    this.onGetMeasurementCategories().at(measureCategoryIndex).get('uniform_size_measurement_id_M').setValue(measurementCategory.uniform_size_measurement_id);
                    this.onGetMeasurementCategories().at(measureCategoryIndex).get('measure_size_M').setValue(measurementCategory.measurement_in_number);
                  }
                  if (measurementCategory.size === 'L') {
                    this.onGetMeasurementCategories().at(measureCategoryIndex).get('uniform_size_measurement_id_L').setValue(measurementCategory.uniform_size_measurement_id);
                    this.onGetMeasurementCategories().at(measureCategoryIndex).get('measure_size_L').setValue(measurementCategory.measurement_in_number);
                  }
                  if (measurementCategory.size === 'XL') {
                    this.onGetMeasurementCategories().at(measureCategoryIndex).get('uniform_size_measurement_id_XL').setValue(measurementCategory.uniform_size_measurement_id);
                    this.onGetMeasurementCategories().at(measureCategoryIndex).get('measure_size_XL').setValue(measurementCategory.measurement_in_number);
                  }
                  if (measurementCategory.size === '2XL') {
                    this.onGetMeasurementCategories().at(measureCategoryIndex).get('uniform_size_measurement_id_2XL').setValue(measurementCategory.uniform_size_measurement_id);
                    this.onGetMeasurementCategories().at(measureCategoryIndex).get('measure_size_2XL').setValue(measurementCategory.measurement_in_number);
                  }
                  if (measurementCategory.size === '3XL') {
                    this.onGetMeasurementCategories().at(measureCategoryIndex).get('uniform_size_measurement_id_3XL').setValue(measurementCategory.uniform_size_measurement_id);
                    this.onGetMeasurementCategories().at(measureCategoryIndex).get('measure_size_3XL').setValue(measurementCategory.measurement_in_number);
                  }
                  if (measurementCategory.size === '4XL') {
                    this.onGetMeasurementCategories().at(measureCategoryIndex).get('uniform_size_measurement_id_4XL').setValue(measurementCategory.uniform_size_measurement_id);
                    this.onGetMeasurementCategories().at(measureCategoryIndex).get('measure_size_4XL').setValue(measurementCategory.measurement_in_number);
                  }
                  if (measurementCategory.size === '5XL') {
                    this.onGetMeasurementCategories().at(measureCategoryIndex).get('uniform_size_measurement_id_5XL').setValue(measurementCategory.uniform_size_measurement_id);
                    this.onGetMeasurementCategories().at(measureCategoryIndex).get('measure_size_5XL').setValue(measurementCategory.measurement_in_number);
                  }
                }
              }
            }
          }
          measureCategoryIndex++;
        }
      } else {
        this.error = response.message;
        this.toastr.danger(response.message, code.error.error);
      }
      this.loading.get_detail[uniformId] = false;
      this.loading.modals = false;
      this.ref.detectChanges();
    }, (error) => {
      this.error = code.error.internal_server_error;
      this.loading.get_detail[uniformId] = false;
      this.loading.modals = false;
      this.toastr.danger(this.error, code.error.error);
      this.ref.detectChanges();
    });
  }

  onGetMeasurementCategories(): FormArray {
    return this.storeForm.get('measurement_categories') as FormArray;
  }

  onPushMeasurementCategories(): FormGroup {
    return new FormGroup({
      measurement_category: new FormControl(null),
      measure_size_XS: new FormControl(null),
      uniform_size_measurement_id_XS: new FormControl(null),
      measure_size_S: new FormControl(null),
      uniform_size_measurement_id_S: new FormControl(null),
      measure_size_M: new FormControl(null),
      uniform_size_measurement_id_M: new FormControl(null),
      measure_size_L: new FormControl(null),
      uniform_size_measurement_id_L: new FormControl(null),
      measure_size_XL: new FormControl(null),
      uniform_size_measurement_id_XL: new FormControl(null),
      measure_size_2XL: new FormControl(null),
      uniform_size_measurement_id_2XL: new FormControl(null),
      measure_size_3XL: new FormControl(null),
      uniform_size_measurement_id_3XL: new FormControl(null),
      measure_size_4XL: new FormControl(null),
      uniform_size_measurement_id_4XL: new FormControl(null),
      measure_size_5XL: new FormControl(null),
      uniform_size_measurement_id_5XL: new FormControl(null),
    });
  }

  onExportExcel(): void {
    if (this.subscriber.export_excel && !this.subscriber.export_excel.closed) {
      return;
    }

    this.loading.export_excel = true;

    this.subscriber.export_excel = this.storeService.uniformSimpleExportExcel({
      ...PageParam.encode(this.pageParam),
      ...this.storeForm.value,
    }).subscribe(res => {
      saveAs(res, 'uniforms.xlsx');
      this.loading.export_excel = false;
      this.ref.markForCheck();
    }, err => {
      this.toastr.danger(code.error.internal_server_error, code.error.error);
      this.loading.export_excel = false;
      this.ref.markForCheck();
    });
  }

  onChangeSchoolLevelAndLocation(item): void {
    if (item) {
      const schoolLevelIds2 = item.map(i => i.school_level_id);
      const schoolLocationIds2 = item.map(i => i.school_location_id);

      this.storeForm.get('school_level_ids').setValue(schoolLevelIds2.length === 0 ? [] : schoolLevelIds2);
      this.schoolLevelIds1.setValue(schoolLevelIds2.length === 0 ? [] : schoolLevelIds2);

      this.storeForm.get('school_location_ids').setValue(schoolLocationIds2.length === 0 ? [] : schoolLocationIds2);
      this.schoolLocationIds1.setValue(schoolLocationIds2.length === 0 ? [] : schoolLocationIds2);

      this.setPage(null, true);
    }
  }

  onChangeStatus(item): void {
    this.storeForm.get('status').setValue(item ? item.status : null);
    this.statusUniform.setValue(item ? item.status : null);

    this.setPage(null, true);
  }

  onClickView(uniformId): void {
    this.getUniformDetail(uniformId);
    this.modalRef = this.modal.open(this.modalViewUniform, {
      size: 'xl',
      centered: true,
    });
  }

  onCloseModal(): void {
    this.modal.dismissAll();
  }

  onClickEdit(uniformId): void {
    this.router.navigate([`${uniformId}/uniform-edit`], {relativeTo: this.route});
  }

  onClickDelete(uniformId): void {
    this.loading.delete[uniformId] = true;
    this.storeService.deleteUniform(uniformId).subscribe((response: ApiModel<UniformModel>) => {
      if (response.status) {
        const index = this.rows.findIndex((uniform: UniformModel) => uniform.uniform_id === uniformId);
        if (index !== -1) {
          this.rows.splice(index, 1);
          this.toastr.success('[Uniform] Deleted!', code.success.success);
        }
      } else {
        this.toastr.danger(response.message, code.error.error);
      }
      this.loading.delete[uniformId] = false;
      this.ref.detectChanges();
    }, (error) => {
      this.toastr.danger(code.error.internal_server_error, code.error.error);
      this.loading.delete[uniformId] = false;
      this.ref.detectChanges();
    });
  }

  onSelect(item) {
    this.uniformList = item.selected;
    for (const i in this.rows) {
      if (this.rows[i]) {
        let changed = false;
        for (const selected of item.selected) {
          if (selected.uniform_id === this.rows[i].uniform_id) {
            this.rows[i].checked = true;
            changed = true;
          }
        }
        if (changed === false) {
          this.rows[i].checked = false;
        }
      }
    }

    for (const i in this.rows) {
      if (this.rows[i].checked !== true || !this.rows[i].checked) {
        this.rows[i].checked = false;
      }
    }
  }

  onClickSendToApproval() {
    this.loading.approve = true;
    const data = {
      uniform_id: this.uniformList,
      status: 'Submitted',
    };
    this.storeService.updateUniformApproval(data).subscribe(response => {
      if (response.status) {
        this.toastr.success('success');
        this.uniformList = [];
        this.setPage(null, true);
      } else {
        this.toastr.danger(response.message, code.error.error);
      }
      this.loading.approve = false;
    }, error => {
      this.loading.approve = false;
      this.toastr.danger(error);
      this.ref.detectChanges();
    });
  }
}
