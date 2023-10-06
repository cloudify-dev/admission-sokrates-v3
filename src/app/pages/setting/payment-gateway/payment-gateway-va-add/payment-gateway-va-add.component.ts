import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbToastrService } from '@nebular/theme';

import { AcademicService } from '../../../../@core/api/academic.service';
import { PaymentGatewayService } from '../../../../@core/api/payment-gateway.service';
import { PaymentCategoryService } from '../../../../@core/api/payment-category.service';

@Component({
  selector: 'skr-payment-gateway-va-add',
  templateUrl: './payment-gateway-va-add.component.html',
  styleUrls: ['./payment-gateway-va-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaymentGatewayVaAddComponent implements OnInit {

  error = null;
  form: FormGroup;
  schoolLocations: any;
  code_bank: string;
  fee_category = [];

  loading = {
    init: true,
    save: false,
    school_locations: false,
    categories: false,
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
        'school_locations': new FormControl(null, Validators.required),
        'category_name': new FormControl(null, Validators.required),
        'company_code': new FormControl(null, Validators.required),
        'va_format': new FormControl(null, Validators.required),
        'sub_company_code': new FormControl(null, Validators.required),
    });
  }

  ngOnInit(): void {
    this.route.params.subscribe( params => {
      this.code_bank = params['code'];
    });
    this.getDataPaymentCategorySetting();
    this.getSchoolLocations();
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

  onChangeCategoryName(item): void {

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


  onChangeSchoolLocation(item) {

  }

  onChangeVAFormat(item) {

  }

  save() {
    this.form.value.payment_type = 'VA';
    this.error = null;
    this.loading.save = true;
    this.ref.detectChanges();
    this.paymentGatewayService
    .integrationCreate(this.code_bank, this.form.value)
    .subscribe(res => {
      if (res.status) {
        this.toastr.success('Data Saved', 'Payment Gateway Setting');

        this.loading.save = false;
        this.ref.detectChanges();

        this.router.navigate([`./bank/${this.code_bank}`], {relativeTo: this.route.parent});
      } else {
        this.error = res.message;
        this.toastr.danger(res.message, 'Data Not Saved');
        this.loading.save = false;
        this.ref.detectChanges();
      }
    }, err => {
      this.loading.save = false;
        this.ref.detectChanges();
    });
  }

  cancel() {
      this.router.navigate([`./bank/${this.code_bank}`], {relativeTo: this.route.parent});
  }

}
