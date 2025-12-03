import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, ViewChild, TemplateRef } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbDialogService, NbToastrService } from '@nebular/theme';
import { AdmissionService } from '../../../../@core/api/admission.service';
import { CkeditorService } from '../../../../@core/utils/ckeditor.service';
import { code } from '../../../../@core/data/code';
import { Observable } from 'rxjs';
import { PagedData, PageInfo, PageParam } from '../../../../@core/data/page';
import { map } from 'rxjs/operators';
import { SortDirection, SortType } from '@swimlane/ngx-datatable';
import swal from 'sweetalert2';
import { AuthService } from '../../../../@core/api/auth.service';
import { TenantService } from '../../../../@core/api/tenant.service';

@Component({
  selector: 'skr-test-schedule-menu-add-v2',
  templateUrl: './test-schedule-menu-add-v2.component.html',
  styleUrls: ['./test-schedule-menu-add-v2.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TestScheduleMenuAddV2Component implements OnInit {
  @ViewChild('tableCandidateList') table: any;
  @ViewChild('quizListModal', { static: true }) quizListModal: TemplateRef<any>;

  pageParam = new PageParam({
    sorts: [
      { prop: 'form_number', dir: SortDirection.asc },
      { prop: 'candidate_name', dir: SortDirection.asc },
      { prop: 'gender', dir: SortDirection.asc },
      { prop: 'date_of_birth', dir: SortDirection.asc },
    ],
  });

  cache = [];
  sortType = SortType;

  loading = {
    save: false,
    candidate: 0,
    quiz: [],
    quizIds: [],
  };

  subscriber = {
    save: null,
    candidate: null,
  };

  subscription = {
    me: null,
    tenant_products: null,
  };

  error = null;

  candidates = [];

  // Track selected candidates per schedule index
  selectedCandidatesPerSchedule: { [scheduleIndex: number]: any[] } = {};

  selectedCandidates = [];
  selectedCandidatesReal = [];


  scheduleForm: FormGroup;

  newQuizId = [];

  profile = null;
  tenantProducts = null;

  datatableHide = false;
  
  // Track which schedule is currently expanded for candidate selection
  activeScheduleIndex: number = -1;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private dialogService: NbDialogService,
    private admissionService: AdmissionService,
    private ref: ChangeDetectorRef,
    public ckeditorService: CkeditorService,
    private authService: AuthService,
    private tenantService: TenantService,
  ) {}

  ngOnInit(): void {
    this.initScheduleForm();
    this.loading.quiz.push({
      save: false,
    });

    this.loading.quizIds.push({
      isExist: false,
      quizId: null,
    });

    this.me();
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
      test_equipment: new FormControl(null),
      schedule_notes: new FormControl(null),
      has_candidate: new FormControl(false),
      // New structure: schedule_forms is parent with candidates as children
      schedule_forms: new FormArray([]),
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
    this.selectedCandidatesPerSchedule = {};
    this.activeScheduleIndex = -1;
  }

  onChangeBatch(item): void {
    this.scheduleForm.controls['batch_id'].markAsTouched();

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
      this.selectedCandidatesPerSchedule = {};
      this.activeScheduleIndex = -1;
    }

    this.setPage(null, true);
  }

  // Get all schedule forms
  onGetScheduleForms(): FormArray {
    return this.scheduleForm.controls['schedule_forms'] as FormArray;
  }

  // Get candidates FormArray for a specific schedule
  onGetCandidatesForSchedule(scheduleIndex: number): FormArray {
    return this.onGetScheduleForms().at(scheduleIndex).get('candidates') as FormArray;
  }

  // Create a new schedule form group (parent)
  onNewScheduleForm(): FormGroup {
    return new FormGroup({
      criteria_id: new FormControl(null, Validators.required),
      assessment_id: new FormControl(null, Validators.required),
      date: new FormControl(null, Validators.required),
      start_time: new FormControl(null, Validators.required),
      end_time: new FormControl(null, Validators.required),
      room_id: new FormControl(null, Validators.required),
      announcement_datetime: new FormControl(null, Validators.required),
      announcement_time: new FormControl(null, Validators.required),
      candidates: new FormArray([], Validators.required),
    });
  }

  // Create a new candidate form (child of schedule)
  onNewCandidateForm(candidate: any): FormGroup {
    return new FormGroup({
      candidate_id: new FormControl(candidate.candidate_id, Validators.required),
      candidate_name: new FormControl(candidate.candidate_name),
      form_number: new FormControl(candidate.form_number),
    });
  }

  // Add a new schedule form
  onAddScheduleForm(): void {
    const scheduleForms = this.onGetScheduleForms();
    scheduleForms.push(this.onNewScheduleForm());
    this.selectedCandidatesPerSchedule[scheduleForms.length - 1] = [];
  }

  // Remove a schedule form
  onRemoveScheduleForm(index: number): void {
    const scheduleForms = this.onGetScheduleForms();
    if (scheduleForms.length > 0) {
      scheduleForms.removeAt(index);
      // Reorganize selectedCandidatesPerSchedule
      const newSelectedCandidates: { [key: number]: any[] } = {};
      Object.keys(this.selectedCandidatesPerSchedule).forEach((key) => {
        const keyNum = parseInt(key, 10);
        if (keyNum < index) {
          newSelectedCandidates[keyNum] = this.selectedCandidatesPerSchedule[keyNum];
        } else if (keyNum > index) {
          newSelectedCandidates[keyNum - 1] = this.selectedCandidatesPerSchedule[keyNum];
        }
      });
      this.selectedCandidatesPerSchedule = newSelectedCandidates;
      
      if (this.activeScheduleIndex === index) {
        this.activeScheduleIndex = -1;
      } else if (this.activeScheduleIndex > index) {
        this.activeScheduleIndex--;
      }
    }
  }

  // Toggle candidate selection panel for a schedule
  toggleCandidateSelection(scheduleIndex: number): void {
    if (this.activeScheduleIndex === scheduleIndex) {
      this.activeScheduleIndex = -1;
    } else {
      this.activeScheduleIndex = scheduleIndex;
    }
    this.ref.detectChanges();
  }

  // Check if a candidate is selected for the active schedule
  isCandidateSelected(candidate: any): boolean {
    if (this.activeScheduleIndex === -1) return false;
    const selected = this.selectedCandidatesPerSchedule[this.activeScheduleIndex] || [];
    return selected.some((c) => c.candidate_id === candidate.candidate_id);
  }

  // Toggle candidate selection for the active schedule
  onToggleCandidateForSchedule(candidate: any): void {
    if (this.activeScheduleIndex === -1) return;

    if (!this.selectedCandidatesPerSchedule[this.activeScheduleIndex]) {
      this.selectedCandidatesPerSchedule[this.activeScheduleIndex] = [];
    }

    const candidates = this.onGetCandidatesForSchedule(this.activeScheduleIndex);
    const existingIndex = this.selectedCandidatesPerSchedule[this.activeScheduleIndex].findIndex(
      (c) => c.candidate_id === candidate.candidate_id
    );

    if (existingIndex !== -1) {
      // Remove candidate
      this.selectedCandidatesPerSchedule[this.activeScheduleIndex].splice(existingIndex, 1);
      // Remove from FormArray
      for (let i = 0; i < candidates.length; i++) {
        if (candidates.at(i).get('candidate_id').value === candidate.candidate_id) {
          candidates.removeAt(i);
          break;
        }
      }
    } else {
      // Add candidate
      this.selectedCandidatesPerSchedule[this.activeScheduleIndex].push(candidate);
      candidates.push(this.onNewCandidateForm(candidate));
    }
    this.ref.detectChanges();
  }

  // Select all visible candidates for the active schedule
  onSelectAllCandidates(): void {
    if (this.activeScheduleIndex === -1) return;

    const candidates = this.onGetCandidatesForSchedule(this.activeScheduleIndex);
    
    // Clear existing
    while (candidates.length > 0) {
      candidates.removeAt(0);
    }
    this.selectedCandidatesPerSchedule[this.activeScheduleIndex] = [];

    // Add all
    this.candidates.forEach((candidate) => {
      if (candidate) {
        this.selectedCandidatesPerSchedule[this.activeScheduleIndex].push(candidate);
        candidates.push(this.onNewCandidateForm(candidate));
      }
    });
    this.ref.detectChanges();
  }

  // Deselect all candidates for the active schedule
  onDeselectAllCandidates(): void {
    if (this.activeScheduleIndex === -1) return;

    const candidates = this.onGetCandidatesForSchedule(this.activeScheduleIndex);
    while (candidates.length > 0) {
      candidates.removeAt(0);
    }
    this.selectedCandidatesPerSchedule[this.activeScheduleIndex] = [];
    this.ref.detectChanges();
  }

  // Get total candidates count across all schedules
  getTotalScheduledCandidates(): number {
    let total = 0;
    const scheduleForms = this.onGetScheduleForms();
    for (let i = 0; i < scheduleForms.length; i++) {
      total += this.onGetCandidatesForSchedule(i).length;
    }
    return total;
  }

  // Check if form is valid for submission
  isFormValidForSubmit(): boolean {
    if (this.scheduleForm.invalid) return false;
    const scheduleForms = this.onGetScheduleForms();
    if (scheduleForms.length === 0) return false;
    for (let i = 0; i < scheduleForms.length; i++) {
      if (this.onGetCandidatesForSchedule(i).length === 0) return false;
    }
    return true;
  }

  getParticipants(): Observable<PagedData<any>> {
    return this.admissionService
      .candidateFiltered({
        ...PageParam.encode(this.pageParam),
        academic_year: this.scheduleForm.controls['academic_year'].value,
        school_level_id: this.scheduleForm.controls['school_level_id'].value,
        school_location_id: this.scheduleForm.controls['school_location_id'].value,
        batch_id: this.scheduleForm.controls['batch_id'].value,
      })
      .pipe(
        map((i) => {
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

  setPageSort($event: any) {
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
      this.datatableHide = true;
      this.loading.candidate = 0;
      pageInfo = this.pageParam.resetPage(this.table?.pageSize);
      this.candidates = [];
      this.cache = [];
    }

    // current page number is determined by last call to setPage
    this.pageParam.fromPageInfo(pageInfo);

    const tempRows = this.candidates.slice(
      this.pageParam.offset,
      this.pageParam.size * (this.pageParam.page_number + 1),
    );
    if (tempRows.some((value) => !value) && this.loading.candidate === 0) {
      this.cache[this.pageParam.page_number] = false;
    }

    // don't load same data twice
    if (this.cache[this.pageParam.page_number]) {
      return;
    }
    this.cache[this.pageParam.page_number] = true;

    // counter of pages loading
    this.loading.candidate++;
    this.ref.detectChanges();

    this.getParticipants().subscribe(
      (pagedData) => {
        if (!pagedData) {
          this.loading.candidate--;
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

        this.loading.candidate--;
        this.datatableHide = false;

        // detect changes
        this.ref.detectChanges();
      },
      (error) => {
        this.loading.candidate--;
        this.datatableHide = false;
        this.cache[this.pageParam.page_number] = false;
        // detect changes
        this.ref.detectChanges();
      },
    );
  }

  onChangeCriteria(item, scheduleIndex: number): void {
    this.onGetScheduleForms()
      .at(scheduleIndex)
      .get('criteria_id')
      .setValue(item ? +item.criteria_id : null);

    this.onGetScheduleForms().at(scheduleIndex).get('assessment_id').setValue(null);
  }

  onChangeDate(item, scheduleIndex: number): void {
    const startDate = new Date(this.scheduleForm.controls['batch_start_date'].value);
    const endDate = new Date(this.scheduleForm.controls['batch_end_date'].value);
    const testDate = new Date(item);
    const scheduleForm = this.onGetScheduleForms().at(scheduleIndex);
    if (scheduleForm.get('valid')) {
      scheduleForm.get('valid').setValue(testDate.getTime() <= endDate.getTime() && testDate.getTime() >= startDate.getTime());
    }
  }

  onChangeAssessment(item, scheduleIndex: number): void {
    this.onGetScheduleForms()
      .at(scheduleIndex)
      .get('assessment_id')
      .setValue(item ? +item.assessment_id : null);
  }

  onChangeRoom(item, scheduleIndex: number): void {
    this.onGetScheduleForms()
      .at(scheduleIndex)
      .get('room_id')
      .setValue(item ? +item.room_id : null);
  }

  async onEditQuiz(index: number): Promise<void> {
    // Mulai check di backend untuk dapatkan URL edit quiz
    await this.redirectToLMSTeacher(this.loading.quizIds[index].quizId);
    //
    // this
    //   .admissionService.editQuiz(index, {
    //   quiz_id: this.loading.quizIds[index].quizId,
    // }).subscribe(res => {
    //   if (res.status) {
    //     const data = res.data;
    //     window.open(`${data.quiz_url}`, '_blank');
    //   } else {
    //     this.toastr.danger(res.message, code.error.error);
    //   }
    // }, err => {
    //   this.toastr.danger(code.error.internal_server_error, code.error.error);
    //   this.ref.detectChanges();
    // });
  }

  onCancel(): void {
    this.admissionService
      .deleteQuizDraft({
        quiz_ids: this.newQuizId,
      })
      .subscribe(
        (res) => {
          this.router.navigate([`../`], { relativeTo: this.route });
        },
        (err) => {
          this.router.navigate([`../`], { relativeTo: this.route });
          this.ref.detectChanges();
        },
      );
  }

  checkDate(): boolean {
    const scheduleForms = this.onGetScheduleForms().value;
    const startDate = new Date(this.scheduleForm.controls['batch_start_date'].value);

    for (let i = 0; i < scheduleForms.length; i++) {
      const schedule = scheduleForms[i];
      
      // Check announcement date
      const announcementDate = new Date(schedule.announcement_datetime);
      const announcementTime = new Date(schedule.announcement_time);
      announcementDate.setHours(announcementTime.getHours());
      announcementDate.setMinutes(announcementTime.getMinutes());

      if (!(announcementDate.getTime() > startDate.getTime())) {
        swal.fire({
          title: 'Warning!',
          text: `Announcement Date for schedule ${i + 1} must be after the batch start date`,
          icon: 'warning',
          confirmButtonColor: '#3085d6',
          confirmButtonText: 'OK',
        });
        return false;
      }

      // Check test date
      const testDate = new Date(schedule.date);
      testDate.setHours(new Date(schedule.start_time).getHours());
      testDate.setMinutes(new Date(schedule.end_time).getMinutes());
      if (!(testDate.getTime() >= startDate.getTime())) {
        swal.fire({
          title: 'Warning!',
          text: `Test Date for schedule ${i + 1} must be after the batch start date!`,
          icon: 'warning',
          confirmButtonColor: '#3085d6',
          confirmButtonText: 'OK',
        });
        return false;
      }

      // Check if schedule has candidates
      if (!schedule.candidates || schedule.candidates.length === 0) {
        swal.fire({
          title: 'Warning!',
          text: `Schedule ${i + 1} must have at least one candidate!`,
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
    if (!this.isFormValidForSubmit()) {
      return;
    }

    console.log(this.scheduleForm.value, this.onGetScheduleForms().value);
    return;

    if (!this.checkDate()) {
      return;
    }

    if (this.subscriber.save) {
      this.subscriber.save.unsubscribe();
    }

    this.loading.save = true;
    this.subscriber.save = this.admissionService
      .scheduleAddV2({
        ...this.scheduleForm.value,
        schedules: this.onGetScheduleForms().value,
      })
      .subscribe(
        (res) => {
          if (res.status) {
            this.toastr.success(code.success.data_saved, code.success.success);
            this.onCancel();
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.save = false;
          this.ref.detectChanges();
        },
        (err) => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.save = false;
          this.ref.detectChanges();
        },
      );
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
      reverseButtons: true,
    });

    if (res.isConfirmed) {
      this.onCreateNewQuiz(elm, idx);
    } else {
      if (res.dismiss && res.dismiss === swal.DismissReason.close) {
        this.loading.quiz[idx].save = false;
      } else if (res.dismiss && res.dismiss === swal.DismissReason.cancel) {
        this.admissionService
          .getFilteredCopyQuiz(idx, {
            ...this.scheduleForm.value,
            candidates: this.selectedCandidates,
          })
          .subscribe(
            (response) => {
              this.loading.quiz[idx].save = false;
              if (response.status) {
                this.dialogService.open(this.quizListModal, { hasScroll: true });
              } else {
                this.toastr.danger(response.message, code.error.error);
              }
              this.ref.detectChanges();
            },
            (err) => {
              this.toastr.danger(code.error.internal_server_error, code.error.error);
              this.loading.quiz[idx].save = false;
              this.ref.detectChanges();
            },
          );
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
    this.subscriber.save = this.admissionService
      .createQuiz(idx, {
        ...this.scheduleForm.value,
        candidates: this.selectedCandidates,
      })
      .subscribe(
        async (res) => {
          if (res.status) {
            this.toastr.success(code.success.data_saved, code.success.success);
            const data = res.data;
            this.loading.quizIds[idx].isExist = true;
            this.loading.quizIds[idx].quizId = data.quiz_id;
            this.newQuizId.push(+this.loading.quizIds[idx].quizId);
            this.loading.quiz[idx].save = false;
            this.ref.detectChanges();

            await this.redirectToLMSTeacher(data.quiz_id);

            // window.open(`https://lms-teacher.sokrates.xyz/pages/quiz/${data.quiz_id}/edit`, '_blank');
            // window.open(`${data.quiz_url}`, '_blank');
            // pada bagian ini  akan mendapatkan quiz_id dari quiz yang sudah dibuat.
            // Kemudian trigger pop up ke LMS Teacher untuk edit quiznya tadi karena belum ada question dan participantnya
            // this.onCancel();
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.quiz[idx].save = false;
          this.ref.detectChanges();
        },
        (err) => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.quiz[idx].save = false;
          this.ref.detectChanges();
        },
      );
  }

  async redirectToLMSTeacher(quizId): Promise<void> {
    const lmsTeacherProduct = this.tenantProducts.find((product: any) => product.code === 'lms_admission');
    const token = await this.authService.getToken().toPromise();

    // console.log('lmsTeacherProduct', lmsTeacherProduct);;
    // console.log('token', token);

    const url = `${lmsTeacherProduct.url}/auth/login?token=${token}&source=auth&redirect_to=pages/quiz/${quizId}/edit`;
    // const url = `http://localhost:4201/auth/login?token=${token}&source=auth&redirect_to=pages/quiz/${quizId}/edit`;;
    window.open(url, '_blank');
  }

  me(): void {
    if (this.subscription.me) {
      this.subscription.me.unsubscribe();
    }

    this.subscription.me = this.authService.check().subscribe((res) => {
      if (res.status) {
        this.profile = res.data;
        this.getTenantProductList();
      } else {
        this.toastr.danger(res.message, code.error.error);
      }
      this.ref.detectChanges();
    });
  }

  getTenantProductList(): void {
    if (this.subscription.tenant_products) {
      this.subscription.tenant_products.unsubscribe();
    }

    this.subscription.tenant_products = this.tenantService
      .getSokratesTenantProducts(this.profile.tenant_uuid)
      .subscribe(
        (res) => {
          if (res.status) {
            this.tenantProducts = res.result.data;
          } else {
            this.error = res.message;
            this.toastr.danger(this.error, code.error.error);
          }

          this.ref.detectChanges();
        },
        (err) => {
          this.error = code.error.internal_server_error;
          this.toastr.danger(this.error, code.error.error);
          this.ref.detectChanges();
        },
      );
  }
}
