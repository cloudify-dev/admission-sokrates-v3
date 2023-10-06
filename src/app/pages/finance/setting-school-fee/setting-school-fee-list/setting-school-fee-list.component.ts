import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, ViewChild} from '@angular/core';
import {FinanceService} from '../../../../@core/api/finance.service';
import {NbMenuService, NbToastrService} from '@nebular/theme';
import {code} from '../../../../@core/data/code';
import {ListFilterQuery} from '../../../../@core/data/settingSchoolFee';
import {ActivatedRoute, Router} from '@angular/router';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';
import {AuthService} from '../../../../@core/api/auth.service';
import {environment} from '../../../../../environments/environment';
import {filter, map} from 'rxjs/operators';

@Component({
  selector: 'skr-setting-school-fee-list',
  templateUrl: './setting-school-fee-list.component.html',
  styleUrls: ['./setting-school-fee-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SettingSchoolFeeListComponent implements OnInit {
  @ViewChild('viewEditAll') viewEditAll;

  class_name = null;
  uploadItems = [
    {title: 'Periodic Sheet'},
    {title: 'Monthly Sheet'},
  ];
  modalRef = null;

  allRowsSelected: boolean = false;
  deletedRowArray: Map<number, number> = new Map();
  categoryList = [];
  statusList = [];

  fee_list: {
    school_fee_student_relation_id: number
    class_id: number
    student_id: number
    fee_name: string
    school_fee_name: string
    total_fee: number
    start_date: string
    due_date: string
    school_fee_status: string,
  }[] = [];

  fee_list_cache: {
    school_fee_student_relation_id: number;
    class_id: number
    class_name: string
    student_id: number
    student_name: string
    fee_name: string
    school_fee_name: string
    total_fee: number
    start_date: string
    due_date: string
    school_fee_status: string,
  }[] = [];

  academic_year = undefined;
  period_id = null;
  school_level_id = null;
  school_location_id = null;
  pathway = null;
  year_level_id = null;
  class_id = null;

  constructor(
    private financeService: FinanceService,
    private route: ActivatedRoute,
    private router: Router,
    private toaster: NbToastrService,
    private cd: ChangeDetectorRef,
    private modal: NgbModal,
    private authService: AuthService,
    private nbMenuService: NbMenuService,
  ) { }
  category = undefined;
  school_fee_status = undefined;

  discountType = [
    {
      label : 'Nominal',
      value : 'NOMINAL',
    },
    {
      label : 'Percentage',
      value : 'PERCENTAGE',
    },
  ];

  discountRows = [
    {
      no: 1,
      discount_type : 'NOMINAL',
      discount_amount : '',
      discount_description : '',
    },
  ];
  sheet = [
    'Periodic Sheet', 'Monthly Sheet',
  ];
  selectedSheet: string;

  selectedDiscountType: 'NOMINAL'|'PERCENTAGE' = 'NOMINAL';
  isDiscount = false;
  discountLabel = 'NO';

  isFine = false;
  fine: number;
  fineLabel = 'NO';

  school_fee: number;
  start_date: Date;
  tempStartDate: string;
  due_date: Date;
  tempDueDate: string;

  searchQuery = '';

  ngOnInit(): void {
    // this.getFeeList();
    this.initUploadContextMenu();
    this.getCategory();
    this.getStatus();
  }

  initUploadContextMenu(): void {
    this.nbMenuService.onItemClick()
      .pipe(
        filter(({ tag }) => tag === 'upload-setting-school-fee'),
        map(({ item: { title } }) => title),
      )
      .subscribe(res => {
        if (res === 'Periodic Sheet') {
          this.onUploadData('periodic');
        } else {
          this.onUploadData('monthly');
        }
      });
  }

  onUploadData(tag: string) {
    if (!this.academic_year || !this.school_level_id) {
      return;
    }
    this.authService.getToken().subscribe(res => {
      const data = {
        token: res,
        back_url: window.location.href,
        academic_year: this.academic_year,
        year_level_id: this.year_level_id,
        school_level_id: this.school_level_id ,
        class_id: this.class_id,
      };
      const searchParams = new URLSearchParams(data);
      window.open(`${environment.spreadsheets.url}/${tag}-setting-school-fee.html?${searchParams.toString()}`, '_self');
      // window.open(`http://localhost:5000/${tag}-setting-school-fee.html?${searchParams.toString()}`, '_self');
    });
  }


  getCategory(): void {
    this.financeService.categoryList().subscribe((res) => {
          if (res.status) {
            this.categoryList = res.data;
            this.cd.detectChanges();
          }
        }, () => {
      this.toaster.danger('Internal Server Error', code.error.error);
    });
  }
  getStatus(): void {
    this.financeService.statusList().subscribe((res) => {
      if (res.status) {
        this.statusList = res.data;
      }
    }, () => {
      this.toaster.danger('Internal Server Error', 'Error');
    });
  }


  onChangeAcademicYear(item): void {
    this.academic_year = item ? item.academic_year : undefined;
    this.period_id = item ? item.period_id : undefined;
    // this.school_level_id = 0;
    // this.year_level_id = 0;
    // this.class_id = 0;
    // this.select-finance-category = undefined;
    // this.status = undefined;
    // this.getFeeList();
  }
  onChangeSchoolLevel(item): void {
    this.school_level_id = item ? item.school_level_id : 0;
    this.school_location_id = item ? item.school_location_id : 0;
    // this.year_level_id = 0;
    // this.class_id = 0;
    // this.select-finance-category = undefined;
    // this.status = undefined;
    this.getFeeList();
  }
  onChangeYearLevel(item): void {
    this.year_level_id = item ? item.year_level_id : 0;
    this.pathway = item ? item.pathway_id : null;
    // this.class_id = 0;
    // this.select-finance-category = undefined;
    // this.status = undefined;
    this.getFeeList();
  }
  onChangeClass(item): void {
    this.class_id = item ? item.class_id : null;
    this.class_name = item ? item.class_name : null;
    this.getFeeList();
    // console.log(this.academic_year, this.year_level_id, this.class_id, this.school_level_id)
  }

  onChangeCategory(item): void {
    this.category = item ? item.category : undefined;
    this.getFeeList();
  }
  onChangeStatus(item): void {
    this.school_fee_status = item ? item.school_fee_status : undefined;
    this.getFeeList();
  }
  onStudentFilterChange(item): void {
    if (item === null) {
      this.fee_list = this.fee_list_cache;
      return;
    }
    this.fee_list = this.fee_list_cache.filter((student) => {
      return student.student_id === item.student_id;
    });
  }
  changeSearchQuery(item): void {
    this.searchQuery = item.target.value;
  }
  search(): void {
    const express = new RegExp(this.searchQuery, 'i');
    this.fee_list = this.fee_list_cache.filter((row) => {
      return express.test(row.school_fee_name) ||
        express.test(row.student_name) ||
        express.test(row.class_name) ||
        express.test(`${new Date(row.start_date).toLocaleDateString('id-ID')}-${new Date(row.due_date).toLocaleDateString('id-ID')}`) ||
        (express.test(row.total_fee?.toString()) || '') ;
    });
  }

  getFeeList(): void {
    const filterObjects: ListFilterQuery = {
      academic_year: this.academic_year,
      school_level_id: this.school_level_id,
      class_id: this.class_id,
      category: this.category,
      school_fee_status: this.school_fee_status,
      period_id: this.period_id,
    };
    this.financeService.listSettingSchoolFee(filterObjects).subscribe((response) => {
      if (response.status) {
        for (const rows of response.data) {
          rows.start_date = new Date(rows.start_date).toLocaleDateString('id-ID');
          rows.due_date = new Date(rows.due_date).toLocaleDateString('id-ID');
          rows.academic_year = `${rows.start_date}-${rows.due_date}`;
        }
        this.fee_list = response.data;
        this.fee_list_cache = response.data;
        this.cd.detectChanges();
      } else {
        this.toaster.warning('Data not found', 'Error');
      }
    });
  }
  select(event, rowId) {
    if (event) {
      if (event.target.checked) {
        this.deletedRowArray.set(rowId, rowId);
      } else {
        this.deletedRowArray.delete(rowId);
        if (this.allRowsSelected) this.allRowsSelected = false;
      }
    }
  }
  handleSelectAll(event): void {
    if (event) {
      if (event.target.checked) {
        this.allRowsSelected = true;
        this.deletedRowArray = new Map(this.fee_list.map(object => {
          return [object.school_fee_student_relation_id, object.school_fee_student_relation_id];
        }));
      } else {
        this.allRowsSelected = false;
        this.deletedRowArray.clear();
      }
    }
    this.cd.detectChanges();
  }
  async deleteAll(): Promise<any>  {
    const mapConverted = Array.from(this.deletedRowArray.values());
    if (mapConverted.length === 0 ) return this.toaster.warning('Please select a row to delete', 'Warning!');
    this.financeService.deleteAll(mapConverted).subscribe(async(response) => {
      if (response.status) {
        this.toaster.success('Successfully deleted selected rows.', 'Success!');
        this.deletedRowArray.clear();
        await this.getFeeList();
        return this.cd.detectChanges();
      } else {
        return this.toaster.warning('Failed to delete rows.', 'Error');
      }
    });
  }

  async handleRowDeleteButton(rowId): Promise<void> {
    this.financeService.deleteSettingSchoolFee(rowId).subscribe(async res => {
      if (!res.status) return this.toaster.danger('Failed to delete all.', code.error.error);
      if (res.status) this.toaster.success('Successfully deleted row.', code.success.success);
      await this.getFeeList();
      this.cd.detectChanges();
    });
  }

  async onClickEdit(ID): Promise<void> {
    await this.router.navigate([`./edit/${ID}`], {relativeTo: this.route});
  }

  onClickView(): void {
    this.modalRef = this.modal.open(this.viewEditAll, {
      size: 'lg',
      backdrop: 'static',
      keyboard: false,
      centered: true,
    });
  }

  onCloseModal(): void {
    this.modal.dismissAll();
  }


  onChangeSheet(item) {
    this.sheet = item ? item.value : null;
    if (item === 'Periodic Sheet') {
      this.openUploadSheetPeriodic();
    } else {
      this.openUploadSheetMonthly();
    }
  }

  openUploadSheetPeriodic() {
    if (!this.academic_year || !this.school_level_id) {
      return;
    }
    this.authService.getToken().subscribe(res => {
      const data = {
        token: res,
        back_url: window.location.href,
        academic_year: this.academic_year,
        year_level_id: this.year_level_id,
        school_level_id: this.school_level_id,
        class_id: this.class_id,
      };
      const searchParams = new URLSearchParams(data);
      // window.open(`${environment.spreadsheets.url}/setting-school-fee.html?${searchParams.toString()}`, '_self');
      window
        .open(`http://localhost:5000/periodic-setting-school-fee.html?${searchParams.toString()}`, '_self');
    });
  }

  openUploadSheetMonthly() {
    if (!this.academic_year || !this.school_level_id) {
      return;
    }
    this.authService.getToken().subscribe(res => {
      const data = {
        token: res,
        back_url: window.location.href,
        academic_year: this.academic_year,
        year_level_id: this.year_level_id,
        school_level_id: this.school_level_id ,
        class_id: this.class_id,
      };
      const searchParams = new URLSearchParams(data);
      // window.open(`${environment.spreadsheets.url}/setting-school-fee.html?${searchParams.toString()}`, '_self');
      window
        .open(`http://localhost:5000/monthly-setting-school-fee.html?${searchParams.toString()}`, '_self');
    });
  }

  onDiscountToggle(): void {
    if (this.isDiscount) {
      this.isDiscount = false;
      this.discountLabel = 'NO';
    } else {
      this.isDiscount = true;
      this.discountLabel = 'YES';
    }
  }

  onFineToggle(): void {
    if (this.isFine) {
      this.isFine = false;
      this.fineLabel = 'NO';
    } else {
      this.isFine = true;
      this.fineLabel = 'YES';
    }
  }

  // Handle discount list
  addDiscountRow(): void {
    const arrayNumber = this.discountRows.length + 1;
    this.discountRows.push({
      no: arrayNumber,
      discount_type : this.selectedDiscountType,
      discount_amount : '',
      discount_description : '',
    });
    // this.toaster.success('Successfully added', code.success.success);
  }
  decreaseDiscountRow(): void {
    this.discountRows.pop();
  }

  onChangeDiscountType(item): void {
    this.selectedDiscountType = item ? item.value : 'NOMINAL';
    for (const row of this.discountRows) {
      row.discount_type = item ? item.value : 'NOMINAL';
    }
  }
  onChangeDiscountAmount(item, index): void {
    if (parseInt(item.target.value, 10) <= 0) {
      this.discountRows[index - 1].discount_amount = undefined;
      return;
    }
    if (!item.target.value || item.target.value === '') return;
    this.discountRows[index - 1].discount_amount = item.target.value;
  }
  onChangeDiscountDescription(item, index): void {
    if (!item.target.value || item.target.value === '') return;
    this.discountRows[index - 1].discount_description = item.target.value;
  }

  onChangeSchoolFee(item): void {
    this.school_fee = item.target.value;
  }
  onChangeFine(item): void {
    this.fine = item.target.value;
  }
  onChangePeriodicStartDate(item): void {
    this.start_date = new Date(item);
    this.tempStartDate = new Date(item).toLocaleDateString('id-ID');
  }
  onChangePeriodicDueDate(item): void {
    this.due_date = new Date(item);
    this.tempDueDate = new Date(item).toLocaleDateString('id-ID');
  }
  onEditAllSave(): void {
    const bodyObject = {
      edit_array: [],
      total_fee: this.school_fee,
      start_date: this.start_date,
      due_date: this.due_date,
      discount: [],
      fine: this.fine,
    };
    bodyObject.discount = [
      ...this.discountRows,
    ];
    const mapConverted = Array.from(this.deletedRowArray.values());
    if (mapConverted.length === 0 ) {
      this.toaster.warning('Please select a row to delete', 'Warning!');
      return;
    }
    bodyObject.edit_array = mapConverted;
    this.financeService.editAll(bodyObject).subscribe(async(response) => {
      if (response.status) {
        this.toaster.success('Successfully edited selected rows.', 'Success!');
        this.onCloseModal();
        await this.deletedRowArray.clear();
        await this.getFeeList();
        return this.cd.detectChanges();
      } else {
        return this.toaster.warning('Failed to edit rows.', 'Error');
      }
    });
  }
}

