import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, ViewChild, TemplateRef } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbDialogService, NbToastrService } from '@nebular/theme';
import { AdmissionService } from '../../../../@core/api/admission.service';
import { CkeditorService } from '../../../../@core/utils/ckeditor.service';
import { code } from '../../../../@core/data/code';
import { Observable } from 'rxjs';
import { PagedData, PageInfo, PageParam } from '../../../../@core/data/page';
import { debounceTime, distinctUntilChanged, map } from 'rxjs/operators';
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
  candidatePageSize = 20;
  candidateScrollThreshold = 80;
  candidateListVersion = 0;

  loading = {
    save: false,
    candidate: 0,
    candidateAll: [],
    quiz: [],
    quizIds: [],
  };

  subscriber = {
    save: null,
    candidate: null,
    search: null,
  };

  subscription = {
    me: null,
    tenant_products: null,
  };

  error = null;

  candidates = [];
  search: FormControl = new FormControl(null);

  scheduleGroupCandidates: { [groupIndex: number]: any[] } = {};

  selectedCandidates = [];
  selectedCandidatesReal = [];

  scheduleForm: FormGroup;

  newQuizId = [];

  profile = null;
  tenantProducts = null;

  datatableHide = false;

  activeScheduleGroupIndex: number = 0;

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
    this.initCandidateSearch();
    this.loading.quiz.push({
      save: false,
    });

    this.loading.quizIds.push({
      isExist: false,
      quizId: null,
    });

    this.me();
  }

  initCandidateSearch(): void {
    this.subscriber.search = this.search.valueChanges
      .pipe(debounceTime(500), distinctUntilChanged())
      .subscribe(() => {
        if (this.scheduleForm.controls['batch_id'].value) {
          this.setPage(null, true);
        }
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
      test_equipment: new FormControl(null),
      schedule_notes: new FormControl(null),
      has_candidate: new FormControl(false),
      schedule_groups: new FormArray([]),
    });
  }

  onGetScheduleGroups(): FormArray {
    return this.scheduleForm.controls['schedule_groups'] as FormArray;
  }

  onGetCriteriaFormsForGroup(groupIndex: number): FormArray {
    return this.onGetScheduleGroups().at(groupIndex).get('criteria_forms') as FormArray;
  }

  onNewScheduleGroup(): FormGroup {
    return new FormGroup({
      announcement_datetime: new FormControl(null, Validators.required),
      announcement_time: new FormControl(null, Validators.required),
      criteria_forms: new FormArray([this.onNewCriteriaForm()]),
      candidate_ids: new FormControl([], Validators.required),
    });
  }

  onNewCriteriaForm(form: any = null): FormGroup {
    return new FormGroup({
      criteria_id: new FormControl(form ? form.criteria_id : null, Validators.required),
      assessment_id: new FormControl(form ? form.assessment_id : null, Validators.required),
      date: new FormControl(form ? form.date : null, Validators.required),
      start_time: new FormControl(form ? form.start_time : null, Validators.required),
      end_time: new FormControl(form ? form.end_time : null, Validators.required),
      room_id: new FormControl(form ? form.room_id : null, Validators.required),
    });
  }

  onAddScheduleGroup(): void {
    const newGroupIndex = this.onGetScheduleGroups().length;
    this.onGetScheduleGroups().push(this.onNewScheduleGroup());
    this.scheduleGroupCandidates[newGroupIndex] = [];
    this.loading.candidateAll.push(false);
    this.loading.quiz.push({ save: false });
    this.loading.quizIds.push({ isExist: false, quizId: null });
  }

  onRemoveScheduleGroup(groupIndex: number): void {
    if (this.onGetScheduleGroups().length > 1) {
      this.onGetScheduleGroups().removeAt(groupIndex);
      // Reindex the candidates tracking
      const newCandidates: { [key: number]: any[] } = {};
      Object.keys(this.scheduleGroupCandidates).forEach((key, idx) => {
        const numKey = parseInt(key, 10);
        if (numKey < groupIndex) {
          newCandidates[numKey] = this.scheduleGroupCandidates[numKey];
        } else if (numKey > groupIndex) {
          newCandidates[numKey - 1] = this.scheduleGroupCandidates[numKey];
        }
      });
      this.scheduleGroupCandidates = newCandidates;
      this.loading.candidateAll.splice(groupIndex, 1);
      this.loading.quiz.splice(groupIndex, 1);
      this.loading.quizIds.splice(groupIndex, 1);
    }
  }

  onPushCriteriaForm(groupIndex: number, form: any = null): void {
    this.onGetCriteriaFormsForGroup(groupIndex).push(this.onNewCriteriaForm(form));
  }

  onPopCriteriaForm(groupIndex: number): void {
    const criterias = this.onGetCriteriaFormsForGroup(groupIndex);
    if (criterias.length > 1) {
      criterias.removeAt(criterias.length - 1);
    }
  }

  isCandidateSelectedInGroup(candidate: any, groupIndex: number): boolean {
    const candidateIds = this.onGetScheduleGroups().at(groupIndex).get('candidate_ids').value || [];
    return candidateIds.includes(candidate.candidate_id);
  }

  onToggleCandidateInGroup(candidate: any, groupIndex: number): void {
    const group = this.onGetScheduleGroups().at(groupIndex);
    const candidateIds = [...(group.get('candidate_ids').value || [])];
    const index = candidateIds.indexOf(candidate.candidate_id);

    if (index === -1) {
      candidateIds.push(candidate.candidate_id);
      if (!this.scheduleGroupCandidates[groupIndex]) {
        this.scheduleGroupCandidates[groupIndex] = [];
      }
      this.scheduleGroupCandidates[groupIndex].push(candidate);
    } else {
      candidateIds.splice(index, 1);
      if (this.scheduleGroupCandidates[groupIndex]) {
        this.scheduleGroupCandidates[groupIndex] = this.scheduleGroupCandidates[groupIndex].filter(
          c => c.candidate_id !== candidate.candidate_id,
        );
      }
    }

    group.get('candidate_ids').setValue(candidateIds);
    group.get('candidate_ids').markAsTouched();
    this.ref.detectChanges();
  }

  isLoadingAllCandidates(groupIndex: number): boolean {
    return !!this.loading.candidateAll[groupIndex];
  }

  isAllCandidatesSelectedInGroup(groupIndex: number): boolean {
    const group = this.onGetScheduleGroups().at(groupIndex);
    if (!group) {
      return false;
    }

    const availableCandidates = this.getAvailableCandidatesForGroup(groupIndex);
    if (!availableCandidates.length) {
      return false;
    }

    const candidateIds = group.get('candidate_ids').value || [];
    return availableCandidates.every(candidate => candidateIds.includes(candidate.candidate_id));
  }

  hasPartialCandidateSelection(groupIndex: number): boolean {
    const group = this.onGetScheduleGroups().at(groupIndex);
    if (!group) {
      return false;
    }

    const candidateIds = group.get('candidate_ids').value || [];
    const availableCandidates = this.getAvailableCandidatesForGroup(groupIndex);
    const selectedVisibleCandidates = availableCandidates.filter(candidate =>
      candidateIds.includes(candidate.candidate_id),
    );

    return selectedVisibleCandidates.length > 0 && selectedVisibleCandidates.length < availableCandidates.length;
  }

  onToggleAllCandidatesInGroup(checked: boolean, groupIndex: number): void {
    const group = this.onGetScheduleGroups().at(groupIndex);
    if (!group || this.isLoadingAllCandidates(groupIndex)) {
      return;
    }

    const totalElements = this.pageParam.total_elements || 0;
    if (totalElements === 0) {
      group.get('candidate_ids').setValue([]);
      this.scheduleGroupCandidates[groupIndex] = [];
      group.get('candidate_ids').markAsTouched();
      this.ref.detectChanges();
      return;
    }

    this.loading.candidateAll[groupIndex] = true;
    const requestVersion = this.candidateListVersion;
    this.ref.detectChanges();

    this.getParticipants({ size: totalElements, offset: 0 }).subscribe(
      pagedData => {
        if (requestVersion !== this.candidateListVersion || !pagedData) {
          this.loading.candidateAll[groupIndex] = false;
          this.ref.detectChanges();
          return;
        }

        const allCandidates = (pagedData && pagedData.data) || [];
        const allCandidateIds = allCandidates.map(candidate => candidate.candidate_id);
        const currentCandidateIds = group.get('candidate_ids').value || [];
        const currentCandidates = this.scheduleGroupCandidates[groupIndex] || [];

        if (checked) {
          const availableCandidates = this.filterCandidatesForGroup(allCandidates, groupIndex);
          const candidateMap = new Map<number, any>();
          [...currentCandidates, ...availableCandidates].forEach(candidate => {
            candidateMap.set(candidate.candidate_id, candidate);
          });

          const candidateIds = Array.from(
            new Set([...currentCandidateIds, ...availableCandidates.map(candidate => candidate.candidate_id)]),
          );
          group.get('candidate_ids').setValue(candidateIds);
          this.scheduleGroupCandidates[groupIndex] = candidateIds
            .map(candidateId => candidateMap.get(candidateId))
            .filter(Boolean);
        } else {
          const candidateIds = currentCandidateIds.filter(candidateId => !allCandidateIds.includes(candidateId));
          group.get('candidate_ids').setValue(candidateIds);
          this.scheduleGroupCandidates[groupIndex] = currentCandidates.filter(
            candidate => !allCandidateIds.includes(candidate.candidate_id),
          );
        }

        group.get('candidate_ids').markAsTouched();
        this.loading.candidateAll[groupIndex] = false;
        this.ref.detectChanges();
      },
      () => {
        this.loading.candidateAll[groupIndex] = false;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
      },
    );
  }

  getSelectedCandidateCount(groupIndex: number): number {
    const group = this.onGetScheduleGroups().at(groupIndex);
    return (group.get('candidate_ids').value || []).length;
  }

  getSelectedCandidatesForGroup(groupIndex: number): any[] {
    return this.scheduleGroupCandidates[groupIndex] || [];
  }

  getAvailableCandidatesForGroup(groupIndex: number): any[] {
    return this.filterCandidatesForGroup(this.candidates, groupIndex);
  }

  filterCandidatesForGroup(candidates: any[], groupIndex: number): any[] {
    // Get all candidate IDs selected in other groups
    const otherGroupCandidateIds: number[] = [];
    for (let i = 0; i < this.onGetScheduleGroups().length; i++) {
      if (i !== groupIndex) {
        const ids = this.onGetScheduleGroups().at(i).get('candidate_ids').value || [];
        otherGroupCandidateIds.push(...ids);
      }
    }

    // Filter candidates: include those not in other groups OR already selected in current group
    const currentGroupIds = this.onGetScheduleGroups().at(groupIndex).get('candidate_ids').value || [];
    return candidates.filter(c => {
      if (!c) return false;
      // Include if: not selected in other groups OR already selected in current group
      return !otherGroupCandidateIds.includes(c.candidate_id) || currentGroupIds.includes(c.candidate_id);
    });

    return this.sortSelectedCandidatesFirst(candidates, currentGroupIds);
  }

  getAvailableCandidateCount(groupIndex: number): number {
    return this.getAvailableCandidatesForGroup(groupIndex).length;
  }

  trackByCandidateId(index: number, candidate: any): number {
    return candidate ? candidate.candidate_id : index;
  }

  onChangeAcademicYear(item): void {
    this.scheduleForm.controls['academic_year'].markAsTouched();
    this.scheduleForm.controls['academic_year'].setValue(item ? item.academic_year_val : null);

    this.scheduleForm.controls['period_id'].markAsTouched();
    this.scheduleForm.controls['period_id'].setValue(item ? item.academic_year_id : null);

    this.scheduleForm.controls['angkatan'].markAsTouched();
    this.scheduleForm.controls['angkatan'].setValue(item ? item.academic_year_val : null);

    this.scheduleForm.controls['school_level_id'].setValue(null);
    this.scheduleForm.controls['school_location_id'].setValue(null);
    this.scheduleForm.controls['batch_id'].setValue(null);
    this.scheduleForm.controls['has_candidate'].setValue(false);
    (this.scheduleForm.controls['schedule_groups'] as FormArray).clear();
    this.scheduleGroupCandidates = {};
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
    this.selectedCandidatesReal = [];
    (this.scheduleForm.controls['schedule_groups'] as FormArray).clear();
    this.scheduleGroupCandidates = {};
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
      if (this.onGetScheduleGroups().length === 0) {
        this.onAddScheduleGroup();
      }
    } else {
      this.scheduleForm.patchValue({
        batch_id: null,
        has_candidate: false,
        batch_start_date: null,
        batch_end_date: null,
      });
      this.candidates = [];
      this.selectedCandidates = [];
      this.selectedCandidatesReal = [];
      (this.scheduleForm.controls['schedule_groups'] as FormArray).clear();
      this.scheduleGroupCandidates = {};
    }

    this.setPage(null, true);
  }

  onChangeCriteriaForGroup(item, groupIndex: number, criteriaIndex: number): void {
    this.onGetCriteriaFormsForGroup(groupIndex)
      .at(criteriaIndex)
      .get('criteria_id')
      .setValue(item ? +item.criteria_id : null);

    this.onGetCriteriaFormsForGroup(groupIndex).at(criteriaIndex).get('assessment_id').setValue(null);
  }

  onChangeAssessmentForGroup(item, groupIndex: number, criteriaIndex: number): void {
    this.onGetCriteriaFormsForGroup(groupIndex)
      .at(criteriaIndex)
      .get('assessment_id')
      .setValue(item ? +item.assessment_id : null);
  }

  onChangeRoomForGroup(item, groupIndex: number, criteriaIndex: number): void {
    this.onGetCriteriaFormsForGroup(groupIndex)
      .at(criteriaIndex)
      .get('room_id')
      .setValue(item ? +item.room_id : null);
  }

  getParticipants(pageOverrides: any = {}): Observable<PagedData<any>> {
    return this.admissionService
      .candidateFiltered({
        ...PageParam.encode(this.pageParam),
        ...pageOverrides,
        academic_year: this.scheduleForm.controls['academic_year'].value,
        school_level_id: this.scheduleForm.controls['school_level_id'].value,
        school_location_id: this.scheduleForm.controls['school_location_id'].value,
        batch_id: this.scheduleForm.controls['batch_id'].value,
        search: (this.search.value || '').trim(),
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
    this.pageParam.sorts = $event.sorts;
    this.setPage(null, true);
  }

  hasMoreCandidates(): boolean {
    const hasLoadedAnyPage = this.cache.some(Boolean);
    return !hasLoadedAnyPage || this.candidates.length < this.pageParam.total_elements;
  }

  onCandidateScroll(event: Event): void {
    const target = event.target as HTMLElement;
    const isNearBottom =
      target.scrollTop + target.clientHeight >= target.scrollHeight - this.candidateScrollThreshold;

    if (isNearBottom) {
      this.loadNextCandidatePage();
    }
  }

  loadNextCandidatePage(): void {
    if (this.loading.candidate > 0 || !this.hasMoreCandidates()) {
      return;
    }

    this.setPage(
      {
        pageSize: this.candidatePageSize,
        offset: (this.pageParam.page_number || 0) + 1,
        count: this.pageParam.total_elements || 0,
        limit: this.candidatePageSize,
      },
      false,
    );
  }

  setPage(pageInfo: PageInfo = null, reset: boolean = false) {
    if (!this.scheduleForm.controls['batch_id'].value) {
      return;
    }

    if (reset) {
      // reset Page
      this.candidateListVersion++;
      this.datatableHide = true;
      this.loading.candidate = 0;
      pageInfo = this.pageParam.resetPage(this.candidatePageSize);
      this.candidates = [];
      this.cache = [];

      if (this.subscriber.candidate) {
        this.subscriber.candidate.unsubscribe();
      }
    }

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

    this.loading.candidate++;
    this.ref.detectChanges();

    this.subscriber.candidate = this.getParticipants().subscribe(
      (pagedData) => {
        if (!pagedData) {
          this.loading.candidate--;
          this.ref.detectChanges();
          return;
        }

        this.pageParam.total_elements = pagedData.page.total_elements;

        const loadedCandidateIds = new Set(this.candidates.map(candidate => candidate && candidate.candidate_id));
        const newCandidates = (pagedData.data || []).filter(candidate => {
          return candidate && !loadedCandidateIds.has(candidate.candidate_id);
        });
        this.candidates = [...this.candidates, ...newCandidates];

        this.loading.candidate--;
        this.datatableHide = false;

        this.ref.detectChanges();
      },
      (error) => {
        this.loading.candidate--;
        this.datatableHide = false;
        this.cache[this.pageParam.page_number] = false;
        this.ref.detectChanges();
      },
    );
  }

  async onEditQuiz(index: number): Promise<void> {
    await this.redirectToLMSTeacher(this.loading.quizIds[index].quizId);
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
    const scheduleGroups = this.onGetScheduleGroups().value;
    const startDate = new Date(this.scheduleForm.controls['batch_start_date'].value);

    for (let g = 0; g < scheduleGroups.length; g++) {
      const group = scheduleGroups[g];
      const announcementDate = new Date(group.announcement_datetime);
      const announcementTime = new Date(group.announcement_time);
      announcementDate.setHours(announcementTime.getHours());
      announcementDate.setMinutes(announcementTime.getMinutes());

      if (!(announcementDate.getTime() > startDate.getTime())) {
        swal.fire({
          title: 'Warning!',
          text: `Announcement Date for Schedule Group ${g + 1} must be after the batch start date`,
          icon: 'warning',
          confirmButtonColor: '#3085d6',
          confirmButtonText: 'OK',
        });
        return false;
      }

      const criterias = group.criteria_forms;
      for (let i = 0; i < criterias.length; i++) {
        const testDate = new Date(criterias[i].date);
        testDate.setHours(new Date(criterias[i].start_time).getHours());
        testDate.setMinutes(new Date(criterias[i].end_time).getMinutes());
        if (!(testDate.getTime() >= startDate.getTime())) {
          swal.fire({
            title: 'Warning!',
            text: `Test Date at row (${i + 1}) for Schedule Group ${g + 1} must be after the batch start date!`,
            icon: 'warning',
            confirmButtonColor: '#3085d6',
            confirmButtonText: 'OK',
          });
          return false;
        }
      }

      if (!group.candidate_ids || group.candidate_ids.length === 0) {
        swal.fire({
          title: 'Warning!',
          text: `Please select at least one candidate for Schedule Group ${g + 1}`,
          icon: 'warning',
          confirmButtonColor: '#3085d6',
          confirmButtonText: 'OK',
        });
        return false;
      }
    }
    return true;
  }

  prepareSubmitData(): any {
    const scheduleGroups = this.onGetScheduleGroups().value;
    const formattedScheduleGroups = scheduleGroups.map((group: any, index: number) => {
      const selectedCandidates = this.scheduleGroupCandidates[index] || [];
      return {
        announcement_datetime: group.announcement_datetime,
        announcement_time: group.announcement_time,
        criterias: group.criteria_forms,
        candidates: selectedCandidates.map((c: any) => ({
          candidate_id: c.candidate_id,
          candidate_name: c.candidate_name,
          form_number: c.form_number,
        })),
      };
    });

    // filter no candidate groups
    const filteredScheduleGroups = formattedScheduleGroups.filter(group => group.candidates && group.candidates.length > 0);

    return {
      ...this.scheduleForm.value,
      schedule_groups: filteredScheduleGroups,
    };
  }

  onSubmit(): void {
    if (!this.checkDate()) {
      return;
    }

    if (this.subscriber.save) {
      this.subscriber.save.unsubscribe();
    }

    this.loading.save = true;
    const submitData = this.prepareSubmitData();

    this.subscriber.save = this.admissionService
      .scheduleAddV2(submitData)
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

    const url = `${lmsTeacherProduct.url}/auth/login?token=${token}&source=auth&redirect_to=pages/quiz/${quizId}/edit`;
    window.open(url, '_blank');
  }

  me(): void {
    if (this.subscription.me) {
      this.subscription.me.unsubscribe();
    }

    this.subscription.me = this.authService.check('test-schedule-menu-add-v2').subscribe((res) => {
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
