import { QuizService } from './../../../../@core/api/quiz.service';
import { AuthService } from './../../../../@core/api/auth.service';
import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, ViewChild, TemplateRef} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbDialogService, NbToastrService} from '@nebular/theme';
import {AdmissionService} from '../../../../@core/api/admission.service';
import {CkeditorService} from '../../../../@core/utils/ckeditor.service';
import {code} from '../../../../@core/data/code';
import {Observable} from 'rxjs';
import {PagedData, PageInfo, PageParam} from '../../../../@core/data/page';
import {map} from 'rxjs/operators';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import swal from 'sweetalert2';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { TenantService } from '../../../../@core/api/tenant.service';
import { ApiModel } from '../../../../@core/data/api';

@Component({
  selector: 'skr-test-schedule-menu-add',
  templateUrl: './test-schedule-menu-add.component.html',
  styleUrls: ['./test-schedule-menu-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TestScheduleMenuAddComponent implements OnInit {

  @ViewChild('tableCandidateList') table: any;
  @ViewChild('tableQuizList') quizTable: any;
  @ViewChild('quizListModal', {static: true}) quizListModal: TemplateRef<any>;

  pageParam = new PageParam({
    sorts: [
      {prop: 'form_number', dir: SortDirection.asc},
      {prop: 'candidate_name', dir: SortDirection.asc},
      {prop: 'gender', dir: SortDirection.asc},
      {prop: 'date_of_birth', dir: SortDirection.asc},
    ],
  });

  cache = {};
  sortType = SortType;

  loading = {
    save: false,
    candidate: false,
    quiz: [],
    quizIds: [],
    copyQuiz: false,
  };

  subscriber  = {
    save: null,
    candidate: null,
    tenant_products: null,
    me: null,
    copyQuiz: null
  };

  dummyData = [
    {
      "quiz_id": "737",
      "category_uuid": "moz96Y",
      "subcategory_uuid": "XM7Gdp",
      "quiz_name": "Matematika-Aljabar 2024-2025-Gelombang I [External] - [00.00.00 sd 23.56.00]",
      "total_question": "0",
      "maximum_attempt": "1",
      "time_per_quiz": "86160",
      "is_randomize_question": false,
      "is_randomize_answer": false,
      "show_score": false,
      "show_answer_key": false,
      "split_result": false,
      "topics": [],
      "user_id": 4141,
      "follow_publish_time": false,
      "created_by": "Strada New",
      "total_data": "31",
      "subcategory_name": "SMK Strada Budi Luhur",
      "subcategory_color": "#000000",
      "total_participant": 1,
      "can_monitoring": true
  },
  {
      "quiz_id": "757",
      "category_uuid": "moz96Y",
      "subcategory_uuid": "XM7Gdp",
      "quiz_name": "Matematika-Aljabar 2024-2025-Gelombang I [External] - [00.00.00 sd 23.01.00]",
      "total_question": "0",
      "maximum_attempt": "1",
      "time_per_quiz": "82860",
      "is_randomize_question": false,
      "is_randomize_answer": false,
      "show_score": false,
      "show_answer_key": false,
      "split_result": false,
      "topics": [],
      "user_id": 4141,
      "follow_publish_time": false,
      "created_by": "Strada New",
      "total_data": "31",
      "subcategory_name": "SMK Strada Budi Luhur",
      "subcategory_color": "#000000",
      "total_participant": 1,
      "can_monitoring": true
  },
  {
      "quiz_id": "753",
      "category_uuid": "moz96Y",
      "subcategory_uuid": "XM7Gdp",
      "quiz_name": "Bahasa Inggris-Grammar 2024-2025-Gelombang I [External] - [00.00.00 sd 23.02.00]",
      "total_question": "0",
      "maximum_attempt": "1",
      "time_per_quiz": "82920",
      "is_randomize_question": false,
      "is_randomize_answer": false,
      "show_score": false,
      "show_answer_key": false,
      "split_result": false,
      "topics": [],
      "user_id": 4141,
      "follow_publish_time": false,
      "created_by": "Strada New",
      "total_data": "31",
      "subcategory_name": "SMK Strada Budi Luhur",
      "subcategory_color": "#000000",
      "total_participant": 1,
      "can_monitoring": false
  },
  {
      "quiz_id": "752",
      "category_uuid": "moz96Y",
      "subcategory_uuid": "XM7Gdp",
      "quiz_name": "Bahasa Inggris-Grammar 2024-2025-Gelombang I [External] - [00.00.00 sd 23.01.00]",
      "total_question": "0",
      "maximum_attempt": "1",
      "time_per_quiz": "82860",
      "is_randomize_question": false,
      "is_randomize_answer": false,
      "show_score": false,
      "show_answer_key": false,
      "split_result": false,
      "topics": [],
      "user_id": 4141,
      "follow_publish_time": false,
      "created_by": "Strada New",
      "total_data": "31",
      "subcategory_name": "SMK Strada Budi Luhur",
      "subcategory_color": "#000000",
      "total_participant": 1,
      "can_monitoring": false
  },
  {
      "quiz_id": "751",
      "category_uuid": "moz96Y",
      "subcategory_uuid": "XM7Gdp",
      "quiz_name": "Matematika-Aljabar 2024-2025-Gelombang I [External] - [01.00.00 sd 23.59.00]",
      "total_question": "0",
      "maximum_attempt": "1",
      "time_per_quiz": "82740",
      "is_randomize_question": false,
      "is_randomize_answer": false,
      "show_score": false,
      "show_answer_key": false,
      "split_result": false,
      "topics": [],
      "user_id": 4141,
      "follow_publish_time": false,
      "created_by": "Strada New",
      "total_data": "31",
      "subcategory_name": "SMK Strada Budi Luhur",
      "subcategory_color": "#000000",
      "total_participant": 1,
      "can_monitoring": false
  },
  {
      "quiz_id": "750",
      "category_uuid": "moz96Y",
      "subcategory_uuid": "XM7Gdp",
      "quiz_name": "Matematika-Aljabar 2024-2025-Gelombang I [External] - [00.00.00 sd 23.58.00]",
      "total_question": "0",
      "maximum_attempt": "1",
      "time_per_quiz": "86280",
      "is_randomize_question": false,
      "is_randomize_answer": false,
      "show_score": false,
      "show_answer_key": false,
      "split_result": false,
      "topics": [],
      "user_id": 4141,
      "follow_publish_time": false,
      "created_by": "Strada New",
      "total_data": "31",
      "subcategory_name": "SMK Strada Budi Luhur",
      "subcategory_color": "#000000",
      "total_participant": 1,
      "can_monitoring": false
  },
  {
      "quiz_id": "749",
      "category_uuid": "moz96Y",
      "subcategory_uuid": "XM7Gdp",
      "quiz_name": "Matematika-Aljabar 2024-2025-Gelombang I [External] - [00.00.00 sd 23.24.00]",
      "total_question": "0",
      "maximum_attempt": "1",
      "time_per_quiz": "84240",
      "is_randomize_question": false,
      "is_randomize_answer": false,
      "show_score": false,
      "show_answer_key": false,
      "split_result": false,
      "topics": [],
      "user_id": 4141,
      "follow_publish_time": false,
      "created_by": "Strada New",
      "total_data": "31",
      "subcategory_name": "SMK Strada Budi Luhur",
      "subcategory_color": "#000000",
      "total_participant": 1,
      "can_monitoring": false
  },
  ]

  error = null;
  tenantProducts = null;
  uuidTenant = null;

  candidates = [];
  questionList = [];

  selectedCandidates = [];
  scheduleForm: FormGroup;

  quizList: Array<any> = [];
  quizCount: number = 0;
  selectedQuizID: number;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private dialogService: NbDialogService,
    private admissionService: AdmissionService,
    private ref: ChangeDetectorRef,
    public ckeditorService: CkeditorService,
    private modalService: NgbModal,
    private authService: AuthService,
    private tenantService: TenantService,
    private quizService: QuizService
  ) { }

  ngOnInit(): void {
    this.initScheduleForm();
    this.loading.quiz.push({
      save: false,
    });

    this.loading.quizIds.push({
      isExist: false,
      quizId: null,
    });
  }

  initScheduleForm() {
    this.scheduleForm = new FormGroup({
      academic_year: new FormControl(null, Validators.required),
      period_id: new FormControl(null, Validators.required),
      angkatan: new FormControl(null),
      school_location_id: new FormControl(null, Validators.required),
      school_level_id: new FormControl(null, Validators.required),
      batch_id: new FormControl(null, Validators.required),
      batch_start_date: new FormControl(null),
      batch_end_date: new FormControl(null),
      announcement_datetime: new FormControl(null, Validators.required),
      announcement_time: new FormControl(null, Validators.required),
      test_equipment: new FormControl(null),
      schedule_notes: new FormControl(null),
      has_candidate: new FormControl(false),
      schedule_forms: new FormArray([this.onNewScheduleForm()]),
    });
  }

  dummyOpenModal() {
    if (!this.uuidTenant) {
      this.me();
    }
    this.modalService.open(this.quizListModal, {
      size: 'xl', 
      backdrop: 'static',
      centered: true
    });
  }

  onChangeAcademicYear(item): void {
    this.scheduleForm.controls['academic_year'].markAsTouched();
    this.scheduleForm.controls['academic_year'].setValue(item ? item.academic_year_val : null);

    this.scheduleForm.controls['period_id'].markAsTouched();
    // this.scheduleForm.controls['period_id'].setValue(item ? item.period_id : null);
    this.scheduleForm.controls['period_id'].setValue(item ? item.academic_year_id : null);

    this.scheduleForm.controls['angkatan'].markAsTouched();
    // this.scheduleForm.controls['angkatan'].setValue(item ? item.angkatan : null);
    this.scheduleForm.controls['angkatan'].setValue(item ? item.academic_year_val : null);

    this.scheduleForm.controls['school_level_id'].setValue(null);
    this.scheduleForm.controls['school_location_id'].setValue(null);
    this.scheduleForm.controls['batch_id'].setValue(null);
    this.scheduleForm.controls['has_candidate'].setValue(false);
  }

  onChangeSchoolLevelAndLocation(item): void {
    this.scheduleForm.controls['school_location_id'].markAsTouched();
    this.scheduleForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);

    this.scheduleForm.controls['school_level_id'].markAsTouched();
    this.scheduleForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);

    this.scheduleForm.controls['batch_id'].setValue(null);
    this.scheduleForm.controls['has_candidate'].setValue(false);
    this.candidates = [];
    this.selectedCandidates = [];
  }

  onChangeBatch(item): void {
    if (item) {
      this.scheduleForm.patchValue({
        batch_id: item.batch_id,
        has_candidate: true,
        batch_start_date: new Date(item.start_datetime),
        batch_end_date: new Date(item.end_datetime),
      });
    } else {
      this.scheduleForm.patchValue({
        batch_id: null,
        has_candidate: false,
        batch_start_date: null,
        batch_end_date: null,
      });
      this.candidates = [];
      this.selectedCandidates = [];
    }
    this.setPage(null, true);
  }

  onGetScheduleForms(): FormArray {
    return this.scheduleForm.controls['schedule_forms'] as FormArray;
  }

  onNewScheduleForm(form: any = null): FormGroup {
    return new FormGroup({
      'criteria_id': new FormControl(form ? form.criteria_id : null, Validators.required),
      'assessment_id': new FormControl(form ? form.assessment_id : null, Validators.required),
      'date': new FormControl(form ? form.date : null, Validators.required),
      'start_time': new FormControl(form ? form.start_time : null, Validators.required),
      'end_time': new FormControl(form ? form.end_time : null, Validators.required),
      'room_id': new FormControl(form ? form.room_id : null, Validators.required),
    });
  }

  onPopScheduleForm(): void {
    this.loading.quiz.pop();
    this.onGetScheduleForms().removeAt(this.onGetScheduleForms().length - 1);
  }

  onPushScheduleForm(form: any = null): void {
    this.loading.quiz.push({
      save: false,
    });

    this.loading.quizIds.push({
      isExist: false,
      quizId: null,
    });
    this.onGetScheduleForms().push(this.onNewScheduleForm(form));
  }

  getParticipants(): Observable<PagedData<any>> {
    return this.admissionService.candidateFiltered({
      ...PageParam.encode(this.pageParam),
      academic_year: this.scheduleForm.controls['academic_year'].value,
      school_level_id: this.scheduleForm.controls['school_level_id'].value,
      school_location_id: this.scheduleForm.controls['school_location_id'].value,
      batch_id: this.scheduleForm.controls['batch_id'].value,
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
            this.toastr.danger(i.message, code.error.error);
          }
        }),
      );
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

    if (!this.scheduleForm.controls['batch_id'].value) {
      return;
    }

    if (reset) {
      // reset Page
      pageInfo = this.pageParam.resetPage(this.table.pageSize);
      this.candidates = [];
      this.cache = [];
    }

    // current page number is determined by last call to setPage
    this.pageParam.fromPageInfo(pageInfo);

    // don't load same data twice
    if (this.cache[this.pageParam.page_number]) {
      return;
    }
    this.cache[this.pageParam.page_number] = true;

    // counter of pages loading
    this.loading.candidate = true;
    this.ref.detectChanges();

    this.getParticipants()
      .subscribe(pagedData => {
        if (!pagedData) {
          this.loading.candidate = false;
          this.ref.detectChanges();
          return;
        }

        // update total count
        this.pageParam.total_elements = pagedData.page.total_elements;


        // create array to store data if missing
        if (!this.candidates || this.candidates.length === 0) {
          // length should be total count
          this.candidates = new Array<any>(pagedData.page.total_elements || 0);
        }

        // calc starting index
        const start = pagedData.page.offset - pagedData.page.size;
        // add new items in correct position
        const rows = [...this.candidates];
        // Insert new rows into correct position
        rows.splice(start, pagedData.page.size, ...pagedData.data);
        // Set rows to our new rows for display
        this.candidates = rows;

        this.loading.candidate = false;

        // detect changes
        this.ref.detectChanges();
      }, error => {
        this.loading.candidate = false;
        // detect changes
        this.ref.detectChanges();
      });
  }

  onSelectCandidate(items: any): void {
    this.selectedCandidates.splice(0, this.selectedCandidates.length);
    this.selectedCandidates.push(...items.selected);
  }

  onChangeCriteria(item, index): void {
    this.onGetScheduleForms().at(index).get('criteria_id').setValue(item ? +item.criteria_id : null);

    this.onGetScheduleForms().at(index).get('assessment_id').setValue(null);
  }

  onChangeDate(item, index): void {
    const startDate = new Date(this.scheduleForm.controls['batch_start_date'].value);
    const endDate = new Date(this.scheduleForm.controls['batch_end_date'].value);
    const testDate = new Date(item);
    this.onGetScheduleForms().at(index).get('valid').setValue(testDate.getTime() <= endDate.getTime() && testDate.getTime() >= startDate.getTime());
  }

  onChangeAssessment(item, index): void {
    this.onGetScheduleForms().at(index).get('assessment_id').setValue(item ? +item.assessment_id : null);
  }

  onChangeRoom(item, index): void {
    this.onGetScheduleForms().at(index).get('room_id').setValue(item ? +item.room_id : null);

    // Mulai cek ke BE apakah quiznya sudah ada atau belum.

    this
        .admissionService
        .checkQuiz(index, {
          ...this.scheduleForm.value,
          candidates: this.selectedCandidates,
        })
        .subscribe(res => {
          if (res.status) {
            let quizId = null;
            let isExist = false;
            if (res.data !== 'none') {
              quizId = res.data.quiz_id;
              isExist = true;
            }

            this.loading.quizIds[index].isExist = isExist;
            this.loading.quizIds[index].quizId = quizId;
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.quiz[index].save = false;
          this.ref.detectChanges();
        });
  }

  onEditQuiz(item, index): void {
    // Mulai check di backend untuk dapatkan URL edit quiz
    this
        .admissionService.editQuiz(index, {
          quiz_id: this.loading.quizIds[index].quizId,
        }).subscribe(res => {
          if (res.status) {
            const data = res.data;
            window.open(`${data.quiz_url}`, '_blank');
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        });
  }

  onCancel(): void {
    this.router.navigate([`../`], {relativeTo: this.route});
  }

  checkDate(): boolean {
    const schedules = this.onGetScheduleForms().value;
    const startDate = new Date(this.scheduleForm.controls['batch_start_date'].value);
    const endDate = new Date(this.scheduleForm.controls['batch_end_date'].value);
    const announcementDate = new Date(this.scheduleForm.controls['announcement_datetime'].value);
    const announcementTime = new Date(this.scheduleForm.controls['announcement_time'].value);
    announcementDate.setHours(announcementTime.getHours());
    announcementDate.setMinutes(announcementTime.getMinutes());

    if (!(announcementDate.getTime() >= startDate.getTime() && announcementDate.getTime() <= endDate.getTime())) {
      swal.fire({
        title: 'Warning!',
        text: 'Announcement Date exceeds batch start date or end date range',
        icon: 'warning',
        confirmButtonColor: '#3085d6',
        confirmButtonText: 'OK',
      });
      return false;
    }

    for (let i = 0; i < schedules.length; i++) {
      const testDate = new Date(schedules[i].date);
      testDate.setHours(new Date(schedules[i].start_time).getHours());
      testDate.setMinutes(new Date(schedules[i].end_time).getMinutes());
      if (!(testDate.getTime() >= startDate.getTime() && testDate.getTime() <= endDate.getTime())) {
        swal.fire({
          title: 'Warning!',
          text: `Test Date at row (${i + 1}) exceeds batch start date or end date range!`,
          icon: 'warning',
          confirmButtonColor: '#3085d6',
          confirmButtonText: 'OK',
        });
        return false;
      }
    }
    return true;
  }

  onSubmit(): void {
    if (this.scheduleForm.invalid) {
      return;
    }

    if (!this.checkDate()) {
      return;
    }

    if (this.subscriber.save) {
      this.subscriber.save.unsubscribe();
    }

    this.loading.save = true;
    this.subscriber.save =
      this
        .admissionService
        .scheduleAdd({
          ...this.scheduleForm.value,
          candidates: this.selectedCandidates,
        })
        .subscribe(res => {
          if (res.status) {
            this.toastr.success(code.success.data_saved, code.success.success);
            this.onCancel();
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.save = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.save = false;
          this.ref.detectChanges();
        });
  }

  async onCreateQuiz(elm, idx) {
    this.loading.quiz[idx].save = true;
    const res = await swal.fire({
      icon: 'question',
      title: 'Create Quiz',
      confirmButtonText: 'New Quiz',
      confirmButtonColor: '#3366ff',
      cancelButtonText: 'Copy From Existing',
      cancelButtonColor: '#3366ff',
      showCancelButton: true,
      showCloseButton: true,
      allowOutsideClick: false,
    });

    if (res.isConfirmed) {
      this.onCreateNewQuiz(elm, idx);
    } else {
      if (res.dismiss && res.dismiss === swal.DismissReason.close) {
        this.loading.quiz[idx].save = false;
      } else if (res.dismiss && res.dismiss === swal.DismissReason.cancel) {
        this
        .admissionService
        .getFilteredCopyQuiz(idx, {
          ...this.scheduleForm.value,
          candidates: this.selectedCandidates,
        })
        .subscribe(response => {
          this.loading.quiz[idx].save = false;
          if (response.status) {
            this.quizList = response.data;
            this.quizCount = response.data.length;
            this.dialogService.open(this.quizListModal, {hasScroll: true, dialogClass: 'add-dialog' });
          } else {
            this.toastr.danger(response.message, code.error.error);
          }
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.quiz[idx].save = false;
          this.ref.detectChanges();
        });
      }
    }
  }

  onCreateNewQuiz(elm, idx): void {
    if (this.scheduleForm.invalid) {
      return;
    }

    if (!this.checkDate()) {
      return;
    }

    if (this.subscriber.save) {
      this.subscriber.save.unsubscribe();
    }

    this.loading.quiz[idx].save = true;
    this.subscriber.save =
      this
        .admissionService
        .createQuiz(idx, {
          ...this.scheduleForm.value,
          candidates: this.selectedCandidates,
        })
        .subscribe(res => {
          if (res.status) {
            this.toastr.success(code.success.data_saved, code.success.success);
            const data = res.data;
            this.loading.quizIds[idx].isExist = true;
            this.loading.quizIds[idx].quizId = data.quiz_id;

            // window.open(`https://lms-teacher.sokrates.xyz/pages/quiz/${data.quiz_id}/edit`, '_blank');
            window.open(`${data.quiz_url}`, '_blank');
            // pada bagian ini akan mendapatkan quiz_id dari quiz yang sudah dibuat.
            // Kemudian trigger pop up ke LMS Teacher untuk edit quiznya tadi karena belum ada question dan participantnya
            // this.onCancel();
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.quiz[idx].save = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.quiz[idx].save = false;
          this.ref.detectChanges();
        });
  }

  getTenantProductList(): void {
    if (this.subscriber.tenant_products) {
      this.subscriber.tenant_products.unsubscribe();
    }

    this.subscriber.tenant_products =
      this
        .tenantService
        .getTenantProducts(this.uuidTenant)
        .subscribe(res => {
          if (res.status) {
            this.tenantProducts = res.data;
          } else {
            this.error = res.message;
            this.toastr.danger(this.error, code.error.error);
          }

          this.ref.detectChanges();
        }, err => {
          this.error = code.error.internal_server_error;
          this.toastr.danger(this.error, code.error.error);
          this.ref.detectChanges();
        });
  }

  me(): void {
    if (this.subscriber.me) {
      this.subscriber.me.unsubscribe();
    }

    this.subscriber.me =
      this
        .authService
        .check()
        .subscribe(res => {
          if (res.status) {
            this.uuidTenant = res.data.tenant_uuid;
            this.getTenantProductList();
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.ref.detectChanges();
        });
  }

  async onRedirect(id: number) {
    const lmsTeacherProduct = this.tenantProducts.find((product: any) => product.url.includes('lms-teacher'));
    const token = await this.authService.getToken().toPromise();
    const url = `${lmsTeacherProduct.url}/pages/quiz/${id}/report?token=${token}&source=auth`;
    window.open(url, '_blank');

    const res = await swal.fire({
      icon: 'question',
      text: 'Are you sure you want to copy this quiz',
      title: 'Create Quiz',
      confirmButtonText: 'Copy From Selected Quiz',
      confirmButtonColor: '#3366ff',
      cancelButtonText: 'Back to Quiz List',
      cancelButtonColor: '#3366ff',
      showCancelButton: true,
      showCloseButton: true,
      allowOutsideClick: false,
    });

    if (res.isConfirmed) {
      this.selectedQuizID = id;
    }
  }
}
