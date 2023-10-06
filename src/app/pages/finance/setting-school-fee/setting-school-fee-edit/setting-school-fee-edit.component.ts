import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, ViewChild} from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {FinanceService} from '../../../../@core/api/finance.service';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {ApiModel} from '../../../../@core/data/api';
import {code} from '../../../../@core/data/code';
import * as moment from 'moment';

@Component({
  selector: 'skr-setting-school-fee-edit',
  templateUrl: './setting-school-fee-edit.component.html',
  styleUrls: ['./setting-school-fee-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SettingSchoolFeeEditComponent implements OnInit {
  // @ViewChild('discountTypeNgSelect') discountTypeNgSelect;
  form: FormGroup;
  dataIsAvailable: boolean = false;
  data: {
    academic_year: string;
    approver_1_date: string|null;
    approver_1_status: boolean;
    approver_2_date: string|null;
    approver_2_status: boolean;
    category: string|null;
    class_id: number|null;
    deposit: number|null;
    description: string|null;
    discount: {
      no?: number|null;
      school_fee_student_relation_id: number|null;
      school_fee_discount_relation_id: number|null;
      discount_description: string|null;
      discount_type: string|null;
      discount_amount: number|null;
      isDeleted: boolean;
    }[];
    due_date: Date|null;
    fee_name: string|null;
    fine: number|null;
    periodic: boolean;
    school_fee_name: string|null;
    school_fee_status: string|null;
    school_fee_student_relation_id: number|null;
    start_date: Date|null;
    student_id: number|null;
    student_name: string|'No Name';
    total_fee: number|null;
    total_payment: number|null;
    user_id_approver_1: number|null;
    user_id_approver_2: number|null;
    class_name: string|null;
    period_name: string|null;
    pathway_name: string|null;
    year_level_name: string|null;
    school_level_name: string|null;
  };
  id: number;
  tempStartDate: string;
  tempDueDate: string;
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
  deletedDiscount: {
    no?: number|null;
    school_fee_student_relation_id: number|null;
    school_fee_discount_relation_id: number|null;
    discount_description: string|null;
    discount_type: string|null;
    discount_amount: number|null;
    isDeleted: boolean;
  }[] = [];
  // discountTypeSelected: string | null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private financeService: FinanceService,
    private toastr: NbToastrService,
    private cd: ChangeDetectorRef,
  ) { }

  ngOnInit(): void {
   this.getParams();
   this.initForm();
  }

  initForm() {
    this.form = new FormGroup({
      'approver': new FormControl(null),
    });
    this.form.get('approver').disable();
  }

  getParams(): void {
    this.route.params.subscribe(async params => {
      this.id = params['id'];
      this.getData();
    });
  }

   getData(): void {
    this.financeService.detailSettingSchoolFee(this.id)
      .subscribe((res: any) => {
        if (res.status) {
          res.data.start_date = new Date(res.data.start_date).toLocaleDateString();
          res.data.due_date = new Date(res.data.due_date).toLocaleDateString();
          this.tempStartDate = res.data.start_date;
          this.tempDueDate = res.data.due_date;
          let index = 0;
          for (const row of res.data.discount) {
            res.data.discount[index].no = index++;
          }
          this.data = res.data;
          // this.data.start_date = moment(new Date(res.data.start_date)).format('MMM, DD YYYY');
          this.dataIsAvailable = true;
          // this.discountTypeSelected = res.data.discount[0].discount_type;
          this.cd.detectChanges();
        } else {
          this.toastr.danger('Failed to retrieve data', 'Error');
          this.dataIsAvailable = false;
        }
      });
  }


  schoolFeeChange(event): void {
    this.data.school_fee_name = event ? event.target.value : undefined;
  }


  schoolFeeDescription(event): void {
    this.data.description = event ? event.target.value : undefined;
  }

  nameOfPaymentChange(event): void {
    this.data.fee_name = event ? event.target.value : undefined;
  }

  totalFeeChange(event): void {
    this.data.total_fee = event ? event.target.value : undefined;
  }
  onChangeDiscountType(event): void {
    for (const rows of this.data.discount) {
      rows.discount_type = event ? event.value : null;
    }
  }
  onChangeDiscountAmount(event, index): void {
    this.data.discount[index].discount_amount = event ? event.target.value : null;
  }
  onChangeDiscountDesc(event, index): void {
    this.data.discount[index].discount_description = event ? event.target.value : null;
  }

  error = null;
  onChangePeriodicStartDate(item): void {
    this.data.start_date = new Date(item);
    this.tempStartDate = new Date(item).toLocaleDateString('id-ID');
  }
  onChangePeriodicDueDate(item): void {
    this.data.due_date = new Date(item);
    this.tempDueDate = new Date(item).toLocaleDateString('id-ID');
  }
  onChangeFine(event): void {
    this.data.fine = event ? event.target.value : null;
  }
  onChangeApprover1(item): void {
    this.data.user_id_approver_1 = item.target.value;
  }

  addDiscountRow(): void {
    const arrayNumber = this.data.discount.length;
    this.data.discount.push({
      no: arrayNumber,
      discount_type : this.data.discount[0]?.discount_type || 'NOMINAL',
      discount_amount : null,
      discount_description : '',
      school_fee_student_relation_id : this.data.discount[0]?.school_fee_student_relation_id || this.data.student_id,
      school_fee_discount_relation_id : null,
      isDeleted: false,
    });

  }

  decreaseDiscountRow(): void {
    const deletedDiscount = this.data.discount.pop();
    deletedDiscount.isDeleted = true;
    this.deletedDiscount.push(deletedDiscount);
  }

  async onSubmit(): Promise<void> {
    this.data.discount = [
      ...this.data.discount,
      ...this.deletedDiscount,
    ];
    this.financeService.editSettingSchoolFee(this.id, this.data).subscribe(async(response: ApiModel<any>) => {
      // console.log(this.data)
      if (response.status) {
        this.toastr.success('Edit Success!', code.success.success);
        this.router.navigate(['pages/finance/setting-school-fee/']);

      } else {
        this.error = response.message;
        this.toastr.danger(response.message, code.error.error);
      }

    }, (error) => {
      this.error = code.error.internal_server_error;
      this.toastr.danger(this.error, code.error.error);
    });
  }

  onChangeApprover2(item): void {
    this.data.user_id_approver_2 = item.target.value;
  }
}
