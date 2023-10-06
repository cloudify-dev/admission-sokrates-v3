import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef} from '@angular/core';
import {FormArray, FormControl, FormGroup} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbDialogService, NbToastrService} from '@nebular/theme';
import {AuthService} from '../../../../@core/api/auth.service';
import {code} from '../../../../@core/data/code';
import {AcademicService} from '../../../../@core/api/academic.service';
import * as moment from 'moment';
import {SettingSchoolFee} from '../../../../@core/data/settingSchoolFee';
import {FinanceService} from '../../../../@core/api/finance.service';
import {StudentService} from '../../../../@core/api/student.service';
import { PaymentCategoryService } from '../../../../@core/api/payment-category.service';
import {Student} from '../../../../@core/data/student';

@Component({
  selector: 'skr-setting-school-fee-add',
  templateUrl: './setting-school-fee-add.component.html',
  styleUrls: ['./setting-school-fee-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SettingSchoolFeeAddComponent implements OnInit {

  months = [
    {
      month_name: 'January',
      month_index: 1,
    },
    {
      month_name: 'February',
      month_index: 2,
    },
    {
      month_name: 'March',
      month_index: 3,
    },
    {
      month_name: 'April',
      month_index: 4,
    },
    {
      month_name: 'May',
      month_index: 5,
    },
    {
      month_name: 'June',
      month_index: 6,
    },
    {
      month_name: 'July',
      month_index: 7,
    },
    {
      month_name: 'August',
      month_index: 8,
    },
    {
      month_name: 'September',
      month_index: 9,
    },
    {
      month_name: 'October',
      month_index: 10,
    },
    {
      month_name: 'November',
      month_index: 11,
    },
    {
      month_name: 'December',
      month_index: 12,
    },
  ];

  approver = null;
  month_fee: number;
  month_start: number;
  month_end: number;
  day = [];
  error = null;
  form: FormGroup;
  fee_category = [{
      fee_id : 1,
      fee_name : 'SPP',
    },
    {
      fee_id : 2,
      fee_name: 'Book',
    },
  ];
  feeRows = [
    {
      no: 1,
      name: '',
      fee: '',
      startDate: '',
      dueDate: '',
    },
  ];
  selectedMonths = new Map();
  selectedStudents = new Map();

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
  selectedDiscountType: 'NOMINAL'|'PERCENTAGE' = 'NOMINAL';
  discountRows = [
    {
      no: 1,
      discountType : '',
      discountAmount : '',
      discountDescription : '',
    },
  ];

  validation = {
    periodic_date: true,
    monthly_date: true,
  };

  isPeriodic = true;
  isDiscount = false;
  isFine = false;
  periodicLabel = 'PERIODIC';
  discountLabel = 'NO';
  fineLabel = 'NO';
  feeTotal = 0;

  period_id = undefined;
  classID = undefined;

  academicYear = undefined;
  yearLevelID = undefined;
  yearLevelName = undefined;
  schoolLevel = undefined;
  feeCategory = undefined;
  nameOfPayment = undefined;
  feeDescription = undefined;
  fine: number;
  approver1: number;
  approver2: number;
  school_fee_status: string;

  studentList: Student[] = [];
  loading: boolean = false;

  allStudentChecked: boolean = false;
  allMonthsChecked: boolean = false;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private dialogService: NbDialogService,
    private ref: ChangeDetectorRef,
    private authService: AuthService,
    private toaster: NbToastrService,
    private academicService: AcademicService,
    private studentService: StudentService,
    private financeService: FinanceService,
    private paymentCategoryService: PaymentCategoryService,
    private cd: ChangeDetectorRef,
  ) { }

  // Handle Student Selects
  onStudentCheckAll(): void {
    if (this.allStudentChecked) {
      this.allStudentChecked = false;
      for (const student of this.studentList) {
        this.selectedStudents.delete(student.student_id + student.class_id);
      }
    } else {
      this.allStudentChecked = true;
      for (const student of this.studentList) {
        this.selectedStudents.set(student.student_id + student.class_id, student);
      }
    }
    this.cd.detectChanges();
  }

  selectStudent($event, student) {
    if ($event) {
      if ($event.target.checked) {
        this.selectedStudents.set(student.student_id + student.class_id, student);
      } else {
        this.selectedStudents.delete(student.student_id + student.class_id);
        if (this.allStudentChecked) {
          this.allStudentChecked = false;
        }
      }
    }
    this.cd.detectChanges();
  }

  onCheckAll(event): void {
    if (event) {
      if (event.target.checked) {
        this.allMonthsChecked = true;
        for (const month of this.months) {
          this.selectedMonths.set(month.month_name, month);
        }
      } else {
        this.allMonthsChecked = false;
        this.selectedMonths.clear();
      }
    }
    this.cd.detectChanges();
  }

  selectMonths(event, month) {
    if (event) {
      if (event.target.checked) {
        this.selectedMonths.set(month.month_name, month);
      } else {
        this.selectedMonths.delete(month.month_name);
        if (this.allMonthsChecked) this.allMonthsChecked = false;
      }
    }
    this.cd.detectChanges();
  }


  // Handle Toggles
  onPeriodicToggle(): void {
    if (this.isPeriodic) {
      this.isPeriodic = false;
      this.periodicLabel = 'MONTHLY';
      this.validation.monthly_date = true;
    } else {
      this.isPeriodic = true;
      this.periodicLabel = 'PERIODIC';
    }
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

  // Handle periods
  addPeriodRow(): void {
    const arrayNumber = this.feeRows.length + 1;
    this.feeRows.push({
      no: arrayNumber,
      name: '',
      fee: '',
      startDate: '',
      dueDate: '',
    });
    // this.toaster.success('Successfully added', code.success.success);
  }
  decreasePeriodRow(): void {
    this.feeRows.pop();
    let total = 0;
    for (const row of this.feeRows) {
      total = total + parseInt(row.fee, 10);
    }
    this.feeTotal = total;
    // this.toaster.success('Successfully Removed', code.success.success);
  }


  // Handle discount list
  addDiscountRow(): void {
    const arrayNumber = this.discountRows.length + 1;
    this.discountRows.push({
      no: arrayNumber,
      discountType : this.selectedDiscountType,
      discountAmount : '',
      discountDescription : '',
    });
    // this.toaster.success('Successfully added', code.success.success);
  }
  decreaseDiscountRow(): void {
    this.discountRows.pop();

    // this.toaster.success('Successfully Removed', code.success.success);
  }
  ngOnInit(): void {
    this.initForm();
    for (let idx = 1; idx < 32; idx++) {
      this.day.push(idx);
    }
    this.getDataPaymentCategorySetting();
  }


  // Handle student list
  onYearChange(event): void {
    this.yearLevelID = event ? event.year_level_id : undefined;
    this.yearLevelName = event ? event.year_level_name : undefined;
  }
  onClassChange(event): void {
    this.classID = event ? event.class_id : undefined;
  }
  // async getStudentList(event): Promise<void> {
  //   const bodyObject = {
  //     academic_year: this.academicYear,
  //     school_level_id: this.schoolLevel,
  //     year_level_id: this.yearLevelID,
  //     class_id : event.class_id,
  //   };
  //   await this.academicService.getClassMemberFiltered(bodyObject).subscribe((response) => {
  //     if (response.status) {
  //       this.studentList = response.data;
  //       console.log(this.studentList)
  //       console.log(response.data)
  //     } else {
  //       this.toaster.danger('Failed fetch', code.error.error);
  //     }
  //   });
  //   this.allStudentChecked = false;
  // }

  async getStudentList(event): Promise<void> {
    const bodyObject = {
      academic_year: this.academicYear,
      school_level_id: this.schoolLevel,
      year_level_id: this.yearLevelID,
      class_id : event.class_id,
    };
    await this.studentService.studentSelectOption(bodyObject).subscribe((response) => {
      if (response.status) {
        this.studentList = response.data;
        // console.log(this.studentList)
        // console.log(response.data)
      } else {
        this.toaster.danger('Failed fetch', code.error.error);
      }
    });
    this.allStudentChecked = false;
  }

  initForm() {
    this.form = new FormGroup({
      'academic_year_id': new FormControl(null),
      'school_level_id' : new FormControl(null),
      'category' : new FormControl(this.fee_category),
      'fee_id' : new FormControl(null),
      'school_fee_name' : new FormControl(null),
      'description' : new FormControl(null),
      'periodic' : new FormControl(this.isPeriodic),
      'paymentsPeriodic' : new FormArray([]),
      'total_fee': new FormControl(null),
      'fee_name': new FormControl(null),
      'start_date': new FormControl(null),
      'end_date' : new FormControl(null),
      'total_payment' : new FormControl(this.feeTotal),
      'paymentsMonthly' : new FormArray([]),
      'hasDiscount' : new FormControl(this.isDiscount),
      'discount' : new FormArray([]),
      'discount_description' : new FormControl(null),
      'discount_amount' : new FormControl(null),
      'discount_type' : new FormControl(this.selectedDiscountType),
      'fine' : new FormControl(this.fine),
      'approver': new FormControl(null),
    });
    this.form.get('approver').disable();
  }

  getDataPaymentCategorySetting(): void {
    this.error = null;
    this.loading = true;
    this.paymentCategoryService
    .getSchoolFeePaymentCategorySetting()
    .subscribe(res => {
      if (res.status) {
        this.fee_category = res.data;
        this.loading = false;
      } else {
        this.error = res.message;
        this.loading = false;
      }
    }, err => {
        this.loading = false;
    });
  }

  onChangeSettingSchoolFee(item): void {
    item?.academic_year ? this.academicYear = item.academic_year : undefined;
    item?.period_id ? this.period_id = item.period_id : undefined;
    item?.period_id  ? this.period_id = item.period_id : undefined;
    item?.school_level_id ? this.schoolLevel = item.school_level_id : undefined;
    item?.category_name ? this.feeCategory = item.category_name : undefined;
  }
  onChangePaymentName(item): void {
    item.target.value !== '' ? this.nameOfPayment = item.target.value : undefined;
  }
  onChangeFeeDescription(item): void {
    item.target.value !== '' ? this.feeDescription = item.target.value : undefined;
  }
  onChangePeriodicFee(item, index): void {
    if (parseInt(item.target.value, 10) <= 0) {
      this.feeRows[index - 1].fee = undefined;
      return;
    }

    this.feeRows[index - 1].fee = item.target.value;
    let total = 0;
    for (const row of this.feeRows) {
      total = total + parseInt(row.fee, 10);
    }
    this.feeTotal = total;
  }
  onChangePeriodicName(item, index): void {
    this.feeRows[index - 1].name = item.target.value;
  }

  onChangePeriodicStartDate(item, index): void {
    this.feeRows[index - 1].startDate = item;
  }
  onChangePeriodicDueDate(item, index): void {
    this.feeRows[index - 1].dueDate = item;
  }

  onChangeDiscountType(item): void {
    this.discountType = item ? item.value : null;
  }
  onChangeDiscountAmount(item, index): void {
    if (parseInt(item.target.value, 10) <= 0) {
      this.discountRows[index - 1].discountAmount = undefined;
      return;
    }
    if (!item.target.value || item.target.value === '') return;
    this.discountRows[index - 1].discountAmount = item.target.value;
  }
  onChangeDiscountDescription(item, index): void {
    if (!item.target.value || item.target.value === '') return;
    this.discountRows[index - 1].discountDescription = item.target.value;
  }

  onChangeFine(item): void {
    this.fine = item.target.value;
  }
  onChangeApprover1(item): void {
    this.approver1 = item.target.value;
  }
  onChangeApprover2(item): void {
    this.approver2 = item.target.value;
  }
  onChangeMonthlyFee(item): void {
    this.month_fee = item ? item.target.value : undefined;
  }
  onChangeMonthlyStartDate(item): void {
    this.month_start = item ? item : undefined;
    this.validateMonthlyDate();
  }
  onChangeMonthlyDueDate(item): void {
    this.month_end = item ? item : undefined;
    this.validateMonthlyDate();
  }
  validateMonthlyDate(): void {
    const startDate = this.month_start;
    const endDate = this.month_end;
    if (startDate && endDate) {

      if (startDate > endDate || endDate < startDate) {
        this.validation.monthly_date = false;
        return;
      }

    }

    this.validation.monthly_date = true;
  }
  onSubmit(): void {
    if (!this.approver1 && !this.approver2) {
      this.school_fee_status = 'Accept';
    } else {
      this.school_fee_status = 'Submitted';
    }
    const bodyObject: SettingSchoolFee = {
      academic_year: this.academicYear,
      category: this.feeCategory,
      school_fee_name: this.nameOfPayment,
      description: this.feeDescription,
      periodic: this.isPeriodic,
      deposit: null,
      students: [],
      hasDiscount: this.isDiscount,
      discount: [],
      fine: this.isFine ? this.fine : null,
      user_id_approver_1: this.approver1 ? this.approver1 : 0,
      user_id_approver_2: this.approver2 ? this.approver2 : 0,
      school_fee_status: this.school_fee_status,
    };
    // console.log(bodyObject);
    // return;
    for (const values of Object.values(bodyObject)) {
      if (values === undefined || values === '') {
        this.toaster.danger('Please provide all the necessary values.', code.warning.warning);
        return;
      }
    }
    if (this.isPeriodic) {
      bodyObject.paymentsPeriodic = [];
      for (const periodicPayment of this.feeRows) {
        const newPeriod = {
          total_fee: parseInt(periodicPayment.fee, 10),
          fee_name: periodicPayment.name,
          start_date: new Date(periodicPayment.startDate),
          end_date: new Date(periodicPayment.dueDate),
          total_payment: null,
        };
        for (const values of Object.values(newPeriod)) {
          if (values === '' || values === undefined) {
            this.toaster.warning('Please make sure you provide all the necessary period information!', code.warning.warning);
            return;
          }
        }
        bodyObject.paymentsPeriodic.push(newPeriod);
      }
      if (bodyObject.paymentsPeriodic.length === 0) {
        this.toaster.warning('Please make sure you input the periodic payments.', code.warning.warning);
      }
    } else {
      bodyObject.paymentsMonthly = {
        total_fee: this.month_fee,
        start_date: this.month_start,
        due_date: this.month_end,
        months: [],
      };
      for (const month of this.selectedMonths) {
        bodyObject.paymentsMonthly.months.push(month[1]);
      }
      for (const values of Object.values(bodyObject.paymentsMonthly)) {
        if (String(values) === '' || values === null || values === undefined) {
          this.toaster.warning('Please make sure you input the monthly payments!', code.warning.warning);
          return;
        }
      }
      if (bodyObject.paymentsMonthly.months.length === 0 && !this.isPeriodic) {
        this.toaster.warning('Please select the months of the payment', code.warning.warning);
        return;
      }
    }


    for (const student of this.selectedStudents) {
      bodyObject.students.push(student[1]);
    }
    if (bodyObject.students.length === 0) {
      this.toaster.warning('Please select the students.', code.warning.warning);
      return;
    }

    for (const discount of this.discountRows) {
      if (this.isDiscount && (discount.discountAmount === '' || discount.discountDescription === '')) {
        this.toaster.warning('Please make sure you filled out the discounts.', code.warning.warning);
        return;
      }
      bodyObject.discount.push({
        discount_amount: parseInt(discount.discountAmount, 10),
        discount_description: discount.discountDescription,
        discount_type: this.selectedDiscountType,
      });
    }
    this.financeService.addSettingSchoolFee(bodyObject)
      .subscribe(response => {
        if (response.status) {
          this.toaster.success('Successfully Added', code.success.success);
          // Redirect to the list page
          this.router.navigate(['pages/finance/setting-school-fee/']);
        } else {
          this.toaster.danger(response.message, code.error.error);
        }
      });
  }
}
