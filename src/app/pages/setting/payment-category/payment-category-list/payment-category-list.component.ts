import { Component, OnInit, TemplateRef, ChangeDetectorRef, OnDestroy } from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbToastrService } from '@nebular/theme';
import {debounceTime, map} from 'rxjs/operators';
import {Observable, Subscription} from 'rxjs';
import { PaymentCategoryService } from '../../../../@core/api/payment-category.service';

@Component({
  selector: 'skr-payment-category-setting-list',
  templateUrl: './payment-category-list.component.html',
  styleUrls: ['./payment-category-list.component.scss'],
})
export class PaymentCategoryListComponent implements OnInit, OnDestroy {

  param = {
      academic_calendar_id: null,
      school_level_relation_id: null,
      report_card: null,
      academic_year: null,
      period_id: null,
      school_level_id: null,
      school_location_id: null,
  };

  error = false;
  loading = false;
  payementCategoryDataSetting: any;
  search: FormControl = new FormControl(null);
  searchSubscription: Subscription;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
    private paymentCategoryService: PaymentCategoryService,
  ) { }

  ngOnInit(): void {
    // this.searchSubscription = this.search.valueChanges
    //   .pipe(debounceTime(1000))
    //   .subscribe(res => {
    //     // this.setPage(null, true);
    //     this.getDataPaymentCategorySetting();
    //   });
    this.getDataPaymentCategorySetting();
  }

  ngOnDestroy() {
    if (this.searchSubscription) {
      this.searchSubscription.unsubscribe();
    }
  }

  getDataPaymentCategorySetting() {
    this.error = null;
    this.loading = true;
    this.ref.detectChanges();
    this.paymentCategoryService
    .getDataPaymentCategorySettingMaster({
      search: this.search.value,
    })
    .subscribe(res => {
      if (res.status) {
        this.payementCategoryDataSetting = res.data;
        this.loading = false;
        this.ref.detectChanges();
      } else {
        this.error = res.message;
        this.loading = false;
        this.ref.detectChanges();
      }
    }, err => {
        this.loading = false;
        this.ref.detectChanges();
    });
  }

  onSearch(): void {
    this.getDataPaymentCategorySetting();
  }

  onClickEdit(value): void {
    this.router.navigate([`../offline/${value}/edit`], {relativeTo: this.route});
  }

  onClickDelete(id) {
    this.paymentCategoryService.deleteDataPaymentCategorySetting(id)
      .subscribe(res => {
        if (res.status) {
          this.toastr.success('Delete data succeed', 'Success');
          this.getDataPaymentCategorySetting();
        } else {
          this.toastr.danger(res.message, 'Data not deleted');
        }
      }, err => {
        this.toastr.danger('Cannot access server endpoint!', 'Connection Error');
      });
  }
}
