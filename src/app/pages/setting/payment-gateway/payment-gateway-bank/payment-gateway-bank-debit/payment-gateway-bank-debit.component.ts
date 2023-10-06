import { Component, OnInit, TemplateRef, ChangeDetectorRef, ChangeDetectionStrategy } from '@angular/core';
import {FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbToastrService } from '@nebular/theme';

import { AcademicService } from '../../../../../@core/api/academic.service';
import { PaymentGatewayService } from '../../../../../@core/api/payment-gateway.service';
import { PaymentCategoryService } from '../../../../../@core/api/payment-category.service';

@Component({
  selector: 'skr-payment-gateway-bank-debit',
  templateUrl: './payment-gateway-bank-debit.component.html',
  styleUrls: ['./payment-gateway-bank-debit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaymentGatewayBankDebitComponent implements OnInit {

  error = null;
  paymentGatewayVADataSetting: any;
  paymentGatewayDebitDataSetting: any;
  schoolLocations: any;
  form: FormGroup;
  code_bank: string;
  bank_name: string;
  fee_category = [];

  loading = {
    init: true,
    save: false,
    school_locations: false,
    categories: false,
    integrations: false,
  };

  vaFormats = [
    {
      code: 'STUDENT_ID',
      name: 'By Student ID',
    },
    {
      code: 'TRANSACTION',
      name: 'By transaction id',
    },
    {
      code: 'CUSTOM',
      name: 'Custom data by upload menu',
    },
  ];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
    private academicService: AcademicService,
    private paymentGatewayService: PaymentGatewayService,
    private paymentCategoryService: PaymentCategoryService,
  ) {
    this.form = new FormGroup({
        'company_code': new FormControl(null, Validators.required),
    });
  }

  ngOnInit(): void {
    this.getDataPaymentCategorySetting();
    this.getSchoolLocations();
    this.route.params.subscribe( params => {
      this.code_bank = params['code'];
    });
    this.getIntegrations();
    this.getParams();
  }

  getIntegrations(): void {
    this.loading.integrations = true;

    this.paymentGatewayService
      .integrations()
      .subscribe(res => {
        if (res.status) {
          this.bank_name = res.data.find(i => i.code === this.code_bank).name;
        } else {
          this.toastr.danger(`[Payment] ${res.message}`, 'Connection Error');
        }
        this.loading.integrations = false;
        this.ref.markForCheck();
      }, err => {
        this.loading.integrations = false;
        this.ref.markForCheck();
        this.toastr.danger('[Payment] Cannot access server endpoint!', 'Connection Error');
      });
  }

  getSchoolLocations() {
    this.loading.school_locations = true;
    this.academicService.getFilteredSchoolLevelAndLocations({})
      .subscribe(res => {
        if (res.status) {
          this.schoolLocations = [
            {
              school_short_name: 'All',
              school_location_uuid: 'ALL',
              school_address: null,
              school_id: 0,
              school_level_id: 0,
              school_level_name: 'All',
              school_location_id: 0,
              school_location_name: 'All',
              school_name: 'All',
              school_phone: null,
            },
            ...res.data,
          ];

        } else {
          this.toastr.danger(res.message);
        }
        this.loading.school_locations = false;
        this.ref.markForCheck();
      }, err => {
        this.toastr.danger('internal server error');
        this.loading.school_locations = false;
        this.ref.markForCheck();
      });
  }

  getDataPaymentCategorySetting(): void {
    this.error = null;
    this.loading.categories = true;
    this.paymentCategoryService
    .getDataPaymentCategorySettingMaster({})
    .subscribe(res => {
      if (res.status) {
        this.fee_category = res.data;
        this.fee_category.map(i => {
          i.label = `${i.payment_source_name} - ${i.category_name}`;
        });
        this.loading.categories = false;
      } else {
        this.error = res.message;
        this.loading.categories = false;
      }
    }, err => {
        this.loading.categories = false;
    });
  }

  getParams(): void {
    this.ref.detectChanges();
    this.paymentGatewayService
    .integrationDetail(
      this.code_bank,
      )
    .subscribe(res => {
      if (res.status) {
        this.paymentGatewayVADataSetting = res.data.filter(i => i.payment_type === 'VA')
          .map(i => {
            return {
              ...i,
              school_location_name : this.schoolLocations.find(x =>
                x.school_location_uuid === i.school_location_uuid).school_location_name,
              category_name : this.fee_category.find(x =>
                x.payment_category_id === i.menu).label,
              va_format_name : this.vaFormats.find(x =>
                x.code === i.va_format).name,
            };
          });
        this.paymentGatewayDebitDataSetting = res.data.filter(i => i.payment_type === 'DEBIT')
          .map(i => {
            return {
              ...i,
              school_location_name : this.schoolLocations.find(x =>
                x.school_location_uuid === i.school_location_uuid).school_location_name,
              category_name : this.fee_category.find(x =>
                x.payment_category_id === i.menu).label,
            };
          });
        this.ref.detectChanges();
      } else {
        this.toastr.danger(`[Payment] ${res.message}`, 'Connection Error');
        this.ref.detectChanges();
      }
    }, err => {
      this.ref.detectChanges();
      this.toastr.danger('[Payment] Cannot access server endpoint!', 'Connection Error');
    });
  }

  onClickVAEdit(value): void {
    this.router.navigate([`../../va/${this.code_bank}/${value}/edit`], {relativeTo: this.route});
  }

  onClickDebitEdit(value): void {
    this.router.navigate([`../../debit/${this.code_bank}/${value}/edit`], {relativeTo: this.route});
  }

  onDelete(schoolLocationId, categoryId) {
    this.loading.save = true;
    this.ref.detectChanges();
    this.paymentGatewayService.integrationDelete(this.code_bank, schoolLocationId, categoryId)
      .subscribe(res => {
        if (res.status) {
          this.toastr.success('Delete data succeed', 'Success');
          this.getParams();
        }
        this.loading.save = false;
        this.ref.detectChanges();
      }, err => {
        this.toastr.danger('Cannot access server endpoint!', 'Connection Error');
        this.loading.save = false;
        this.ref.detectChanges();
      });
  }

  cancel() {
    this.router.navigate(['.'], {relativeTo: this.route.parent});
  }

}
