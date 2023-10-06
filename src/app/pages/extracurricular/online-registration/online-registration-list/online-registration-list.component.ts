import {ChangeDetectorRef, Component, OnInit, ViewChild} from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {PagedData, PageInfo, PageParam} from '../../../../@core/data/page';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {Observable, Subscription} from 'rxjs';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {StudentOnlineRegistrationModel} from '../../../../@core/data/student-online-registration';
import {code} from '../../../../@core/data/code';
import {ExtracurricularService} from '../../../../@core/api/extracurricular.service';
import {ExculOnlineRegistrationModel} from '../../../../@core/data/excul-online-registration';
import {map} from 'rxjs/internal/operators';
import {AcademicOnlineRegistrationModel} from '../../../../@core/data/academic-online-registration';
import {AuthService} from '../../../../@core/api/auth.service';
import {RuleOnlineRegistrationModel} from '../../../../@core/data/rule-online-registration';

@Component({
  selector: 'skr-online-registration-list',
  templateUrl: './online-registration-list.component.html',
  styleUrls: ['./online-registration-list.component.scss'],
})
export class OnlineRegistrationListComponent implements OnInit {
  @ViewChild('tableExculList') table: any = null;
  ruleData: RuleOnlineRegistrationModel;
  studentData: StudentOnlineRegistrationModel;
  academicData: AcademicOnlineRegistrationModel;
  rowsExcul: Array<ExculOnlineRegistrationModel>;
  error = null;
  userID: number = null;
  studentID: number = null;
  isLoading = false;
  isSaving = false;
  form: FormGroup;

  registrationData = [];
  arr_date = [];
  today: Date;

  pageParam = new PageParam({
    sorts: [
      {prop: 'excul_name', dir: SortDirection.asc},
      {prop: 'excul_schedule', dir: SortDirection.asc},
      {prop: 'excul_date', dir: SortDirection.asc},
      {prop: 'participant', dir: SortDirection.asc},
      {prop: 'max_regis_date', dir: SortDirection.asc},
      {prop: 'excul_fee', dir: SortDirection.asc},

    ],
  });

  sortType = SortType;
  cache: Array<boolean>;

  search: FormControl = new FormControl(null);
  filter: FormControl = new FormControl(null);
  searchSubscription: Subscription;
  filterSubscription: Subscription;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private exculService: ExtracurricularService,
    private authService: AuthService,
  ) {
  }

  ngOnInit(): void {
    this.isLoading = true;
    this.getUser();
  }

  getUser() {
    this.authService.getUser()
      .subscribe(response => {
        this.userID = response.user_id;
        // console.log('user', response);
        this.getStudentData();
      }, error => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(this.error);
      });
  }

  getStudentData() {
    this.ref.detectChanges();
    this.exculService.studentDetail(this.userID)
      .subscribe(response => {
        if (response.status) {
          this.studentID = response.data.student_id;
          this.studentData = response.data;
          // console.log('student', response);
          this.getAcademicData();
        } else {
          this.error = response.message;
          // console.log('student', response);
          this.toastr.danger(this.error);
        }
      }, error => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(this.error);
      });
  }

  getAcademicData() {
    this.ref.detectChanges();
    this.exculService.academicDetail(this.studentID)
      .subscribe(response => {
        if (response.status) {
          // console.log('academic', response);
          this.academicData = response.data;
          this.getRuleData();
        } else {
          this.error = response.message;
          // console.log(response.message);
          this.toastr.danger(this.error);
        }
      }, error => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(this.error);
      });
  }

  getRuleData() {
    this.ref.detectChanges();
    this.exculService.ruleDetail(this.studentID)
      .subscribe(response => {
        if (response.status) {
          this.ruleData = response.data;
          // console.log('rule', response);
          this.getRegistrations();
        } else {
          this.error = response.message;
          this.toastr.danger(this.error);
        }
      }, error => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(this.error);
      });
  }

  getRegistrations() {
    this.ref.detectChanges();
    this.exculService.checkRegister(this.studentID)
      .subscribe(response => {
        if (response.status) {
          // console.log('regis', response);
          for (let i = 0; i < response.data.length; i++) {
            this.registrationData.push(response.data[i].excul_id);
          }
          // console.log('regis data', this.registrationData);
          this.setPage(null, true);
        } else {
          this.error = response.message;
          this.toastr.danger(this.error);
        }
      }, error => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(this.error);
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

  toggleExpandRow(row) {
    this.table.rowDetail.toggleExpandRow(row);
  }

  setPage(pageInfo: PageInfo = null, reset: boolean = false) {
    if (reset) {
      // reset Page
      pageInfo = this.pageParam.resetPage(this.table ? this.table.pageSize : null);
      this.rowsExcul = [];
      this.cache = [];
    }

    // current page number is determined by last call to setPage
    this.pageParam.fromPageInfo(pageInfo);

    // don't load same data twice
    if (this.hasCache(pageInfo.pageSize)) {
      return;
    }

    if (this.cache) {
      // set cache
      this.cache = this.cache.fill(true, this.pageParam.offset, this.pageParam.offset + this.pageParam.size);
    }

    // counter of pages loading
    this.isLoading = true;
    this.ref.detectChanges();

    this
      .getExcul()
      .subscribe(pagedData => {

        if (!pagedData) {
          this.isLoading = false;
          this.ref.detectChanges();
          return;
        }

        // update total count
        this.pageParam.total_elements = pagedData.page.total_elements;

        // create array to store data if missing
        if (!this.rowsExcul || this.rowsExcul.length === 0) {
          // length should be total count
          this.rowsExcul = new Array<ExculOnlineRegistrationModel>(pagedData.page.total_elements || 0);
        }

        // create array to store cache
        if (!this.cache || this.cache.length === 0) {
          this.cache = new Array<boolean>(pagedData.page.total_elements || 0).fill(false);
        }

        // calc starting index
        const start = pagedData.page.offset - pagedData.page.size;

        // add new items in correct position
        this.rowsExcul.splice(start, pagedData.page.size, ...pagedData.data);

        this.isLoading = false;

        // detect changes
        this.ref.detectChanges();
      }, error => {

        this.isLoading = false;
      });
  }

  hasCache(pageSize) {
    if (!this.cache || this.cache.length === 0) {
      return false;
    }

    const foundCacheIndex = this.cache
      .slice(this.pageParam.offset, this.pageParam.offset + pageSize - 1)
      .indexOf(false);

    return foundCacheIndex < 0;
  }

  getExcul(): Observable<PagedData<ExculOnlineRegistrationModel>> {

    return this.exculService.getExcul(this.studentID)
      .pipe(
        map(i => {
          // console.log(i);

          if (i.status) {
            this.isLoading = false;
            this.ref.detectChanges();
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
            this.isLoading = false;
            this.error = i.message;
            this.toastr.danger(i.message, code.error.error);
          }
        }),
      );
  }

  checkRegister(exculID) {
    this.ref.detectChanges();
    const check = this.registrationData.includes(exculID);
    return !check;
  }

  dateValidation(exculID) {
    // if (this.rowsExcul.find(binod => binod.excul_id === exculID).max_registration_date) {
    //   return true;
    // }
    return false;
    // this.arr_date = [];
    // let start: any;
    // if (moment() > moment(this.rowsExcul.find(binod => binod.excul_id === exculID).activity_start_date)) {
    //   start = moment();
    // }
    //
    // const end = moment(this.rowsExcul.find(binod => binod.excul_id === exculID).activity_end_date);
    //
    // if (start && end) {
    //
    //   while (start <= end) {
    //     for (let i = 0; i < this.rowsExcul.find(binod => binod.excul_id === exculID).activity_end_date.length; i++) {
    //       if (start.format('dddd') === excul.schedule[i].schoolday.description) {
    //         this.arr_date.push(start.format('YYYY-MM-DD'));
    //       }
    //     }
    //     start = moment(start, 'YYYY-MM-DD').add(1, 'days');
    //   }
    // }
  }

  participantsValidation(exculID) {
    this.isSaving = true;
    this.exculService.checkParticipants(
      exculID,
    ).subscribe(response => {
      if (response.status) {
        this.ref.detectChanges();
        // console.log(response.data);
        if (this.rowsExcul.find(binod => binod.excul_id === exculID).maximum_participant <= response.data[0].total_participants) {
          return true;
        }
        return false;
      } else {
        // console.log(response.message);
        this.error = response.message;
        this.toastr.danger(response.message);
        return false;
      }
      this.isSaving = false;
    }, error => {
      this.error = code.error.internal_server_error;
      this.toastr.danger(code.error.internal_server_error);
      this.isSaving = false;
      return false;
    });
    return false;
  }

  onRegis(exculID) {
    // console.log('click', exculID);
    const checkDate: boolean = this.dateValidation(exculID);
    const checkParticipants: boolean = this.participantsValidation(exculID);

    if (checkDate && checkParticipants) {
      this.isSaving = true;
      this.exculService.regisExcul(
        exculID,
        this.studentID,
      ).subscribe(response => {
        if (response.status) {
          this.toastr.success('Extracurricular Registered Successfully', 'Success');
          this.ref.detectChanges();
        } else {
          // console.log(response.message);
          this.error = response.message;
          this.toastr.danger(response.message);
        }
        this.isSaving = false;
      }, error => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error);
        this.isSaving = false;
      });
    } else if (checkDate && !checkParticipants) {
      this.toastr.danger('Jumlah participant sudah melebihi batas');
    } else if (!checkDate && checkParticipants) {
      this.toastr.danger('Tanggal melewati tanggal maksimum pendaftaran');
    } else {
      this.toastr.danger('Tanggal melewati tanggal maksimum pendaftaran & Jumlah participant sudah melebihi batas');
    }
  }

  // checkRegistered(participant: any) {
  //   const check = participant ? participant.some(item => item.student_id === this.studentID) : false;
  //   return check;
  // }

  // onRegisterExcul(event: any, excul: any, participants: any) {
  //   const totalParticipant = participants ? participants.length : 0;
  //   if (totalParticipant < excul.maximum_participant) {
  //     if (event) {
  //       this.generateDate(excul);
  //
  //       const dataParticipant = [{
  //         'excul_id': excul.excul_id,
  //         'student_id': this.studentId
  //       }];
  //
  //       const storeData = {
  //         participant: dataParticipant,
  //         date: this.arr_date
  //       };
  //
  //       this.exculService.addParticipant(excul.excul_id, storeData)
  //         .subscribe((response: ExtracurricularExcul) => {
  //           if (response['error'] === 0) {
  //             swal.fire({
  //               title: 'Success',
  //               text: 'Registration Success',
  //               icon: 'success'
  //             });
  //
  //             this.getExcul();
  //           } else {
  //             this.toastr.error('[Registration] ' + response['message'], 'Invalid Response');
  //           }
  //         }, error => {
  //           this.toastr.error('[Registration] Cannot access server endpoint!', 'Connection Error');
  //         });
  //     }
  //   } else {
  //     swal.fire({
  //       title: 'Error',
  //       text: 'Registration failed, extracurricular has been reached maximum participant',
  //       icon: 'error',
  //     });
  //   }
  // }
  //
  // generateDate(excul) {
  //   this.arr_date = [];
  //   let start: any;
  //   if (moment() > moment(excul.activity_start_date)) {
  //     start = moment();
  //   } else {
  //     start = moment(excul.start_date);
  //   }
  //   const end = moment(excul.end_date);
  //
  //   if (start && end) {
  //
  //     while (start <= end) {
  //       for (let i = 0; i < excul.schedule.length; i++) {
  //         if (start.format('dddd') === excul.schedule[i].schoolday.description) {
  //           this.arr_date.push(start.format('YYYY-MM-DD'));
  //         }
  //       }
  //       start = moment(start, 'YYYY-MM-DD').add(1, 'days');
  //     }
  //   }
  // }

}


//
// sortType = SortType;
// cache: Array<boolean>;
//
// search: FormControl = new FormControl(null);
// filter: FormControl = new FormControl(null);
// searchSubscription: Subscription;
// filterSubscription: Subscription;
//
// rowsStudent = [
//   {
//     name: 'Angelia Setiadi',
//     school_location: 'SMA Kebon Dalem',
//     year_school_level: 'XI - SMA',
//     academic_year: '2020-2021 (Genap)',
//     module_name: 'Extracurricular',
//     period_start_date: 'Monday, 22 March 2021, 08:00',
//     period_end_date: 'Wednesday, 10 March 2021, 23:59',
//     rule_description: 'SMA Kebon Dalem',
//     extracurricular_selection: '1 - 1 Extracurricular',
//   },
// ];

// rowsExcul = [
//   {
//     excul_name: 'Bernyanyi',
//     excul_schedule: 'Friday (08:00 - 09:00)',
//     excul_date: '26 April 2021 - 30 June 2021 (9 sessions)',
//     participant: '1 - 3 (3 participant)',
//     max_regis_date: '30 April 2022',
//     excul_fee: 'Rp 10000',
//   },
//   {
//     excul_name: 'Gelut',
//     excul_schedule: 'Saturday (08:00 - 09:00)',
//     excul_date: '26 April 2021 - 30 June 2021 (9 sessions)',
//     participant: '1 - 10 (10 participant)',
//     max_regis_date: '30 April 2022',
//     excul_fee: 'Rp 5000',
//   },
//   {
//     excul_name: 'Debat',
//     excul_schedule: 'Friday (08:00 - 09:00)',
//     excul_date: '26 April 2021 - 30 June 2021 (9 sessions)',
//     participant: '1 -2 (2 participant)',
//     max_regis_date: '30 April 2022',
//     excul_fee: 'Rp 0',
//   },
// ];
