import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, ViewChild, TemplateRef} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbDialogService, NbToastrService} from '@nebular/theme';
import {AdmissionService} from '../../../../@core/api/admission.service';
import {CkeditorService} from '../../../../@core/utils/ckeditor.service';
import {code} from '../../../../@core/data/code';
import {PageParam} from '../../../../@core/data/page';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import * as moment from 'moment';
import swal from 'sweetalert2';
import {AuthService} from '../../../../@core/api/auth.service';
import {TenantService} from '../../../../@core/api/tenant.service';

@Component({
  selector: 'skr-test-schedule-menu-edit',
  templateUrl: './test-schedule-menu-edit.component.html',
  styleUrls: ['./test-schedule-menu-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TestScheduleMenuEditComponent implements OnInit {

  @ViewChild('tableCandidateList') table: any;
  @ViewChild('quizListModal', {static: true}) quizListModal: TemplateRef<any>;


  pageParam = new PageParam({
    sorts: [
      {prop: 'form_number', dir: SortDirection.asc},
      {prop: 'candidate_name', dir: SortDirection.asc},
      {prop: 'gender', dir: SortDirection.asc},
      {prop: 'date_of_birth', dir: SortDirection.asc},
    ],
  });

  isValid = true;

  cache = {};
  sortType = SortType;

  loading = {
    announcement: false,
    save: false,
    init: false,
    candidate: false,
    quiz: [],
    quizIds: [],
  };

  subscriber = {
    announcement: null,
    init: null,
    save: null,
    candidate: null,
  };

  subscription = {
    me: null,
    tenant_products: null,
  };

  criterias = {
    create: [],
    update: [],
    delete: [],
    init: [],
  };

  participants = {
    create: [],
    init: [],
    delete: [],
  };

  id = null;
  error = null;
  scheduleForm: FormGroup;
  candidates = [];
  selectedCandidates = [];

  newQuizId = [];
  profile = null;
  tenantProducts = null;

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
  ) { }

  ngOnInit(): void {
    this.initScheduleForm();
    this.route.params
      .subscribe(params => {
        this.id = +params.schedule_id;
        this.validateSchedule(this.id);
      });

    this.me();
  }

  initScheduleForm() {
    this.scheduleForm = new FormGroup({
      academic_year: new FormControl(null, Validators.required),
      academic_year_label: new FormControl({value: null, disabled: true}, Validators.required),
      school_location_id: new FormControl(null, Validators.required),
      school_location_name: new FormControl(null),
      school_level_id: new FormControl(null, Validators.required),
      school_level_name: new FormControl(null),
      school_level_name_label: new FormControl({value: null, disabled: true}),
      batch_start_date: new FormControl(null),
      batch_end_date: new FormControl(null),
      batch_id: new FormControl(null, Validators.required),
      batch_name: new FormControl(null),
      batch_name_label: new FormControl({value: null, disabled: true}),
      announcement_datetime_label: new FormControl(null),
      announcement_time_label: new FormControl(null),
      announcement_datetime: new FormControl(null, Validators.required),
      announcement_time: new FormControl(null, Validators.required),
      equipments: new FormControl(null),
      notes: new FormControl(null),
      has_candidate: new FormControl(false),
      schedule_forms: new FormArray([]),
      participants: new FormControl(null),
    });
  }

  validateSchedule(scheduleId: number): void {
    if (this.subscriber.announcement) {
      this.subscriber.announcement.unsubscribe();
    }
    this.loading.announcement = true;
    this.subscriber.announcement =
      this
        .admissionService
        .scheduleValidateAnnouncement(scheduleId)
        .subscribe(res => {
          if (res.status) {
            if (!res.data) {
              this.error = 'Sorry, this data is being used in another transaction!';
            } else {
              this.getSchedules(this.id);

            }
          } else {
            this.error = res.message;
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.announcement = false;
          this.ref.detectChanges();
        }, err => {
          this.loading.announcement = false;
          this.error = code.error.internal_server_error;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        });
  }

  getSchedules(id: number): void {
    if (this.subscriber.init) {
      this.subscriber.init.unsubscribe();
    }

    this.loading.init = true;
    this.subscriber.init =
      this
        .admissionService
        .scheduleDetail(id)
        .subscribe(res => {
          if (res.status) {
            this.patchValue(res.data);
          } else {
            this.error = res.message;
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.init = false;
          this.ref.detectChanges();
        }, err => {
          this.error = code.error.internal_server_error;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.init = false;
          this.ref.detectChanges();
        });
  }

  patchValue(data: any): void {
    this.scheduleForm.patchValue({
      academic_year: data.academic_year,
      academic_year_label: data.academic_year,
      school_location_id: data.school_location_id,
      school_location_name: data.school_location_name,
      school_level_id: data.school_level_id,
      school_level_name: data.school_level_name,
      school_level_name_label: data.school_level_name,
      batch_start_date: new Date(data.start_datetime),
      batch_end_date: new Date(data.end_datetime),
      batch_id: data.batch_id,
      batch_name: data.batch_name,
      batch_name_label: data.batch_name,
      announcement_datetime: new Date(data.announcement),
      announcement_datetime_label: moment(new Date(data.announcement)).format('MMM, DD yyyy'),
      announcement_time: new Date(data.announcement),
      announcement_time_label: moment(new Date(data.announcement)).format('HH:mm'),
      equipments: data.equipments,
      notes: data.notes,
      has_candidate: data.has_candidate,
    });

    this.isValid = data.is_valid;
    if (data.participants.length > 0) {
      this.participants.init = data.participants;
      this.selectedCandidates.push(...data.participants);
      this.candidates.push(...data.participants);
    }
    for (const schedule of data.criterias) {
      const startTime = schedule.start_time.split(':');
      const endTime = schedule.end_time.split(':');
      schedule.start_time_label = `${startTime[0]}:${startTime[1]}`;
      schedule.end_time_label = `${endTime[0]}:${endTime[1]}`;
      schedule.start_time = new Date(`${schedule.test_date}T${schedule.start_time}`);
      schedule.end_time = new Date(`${schedule.test_date}T${schedule.end_time}`);
      this.onPushScheduleForm(schedule);
    }
    this.criterias.update = this.scheduleForm.controls['schedule_forms'].value;
    this.getParticipants();
  }

  onGetScheduleForms() {
    return this.scheduleForm.controls['schedule_forms'] as FormArray;
  }

  onNewScheduleForm(form: any = null): FormGroup {
    return new FormGroup({
      'schedule_criteria_id': new FormControl(form ? form.schedule_criteria_id : null),
      'schedule_id': new FormControl(this.id),
      'criteria_id': new FormControl(form ? form.criteria_id : null, Validators.required),
      'assessment_id': new FormControl(form ? form.assessment_id : null, Validators.required),
      'test_date': new FormControl(form ? new Date(form.test_date) : null, Validators.required),
      'date_label': new FormControl(form ? moment(new Date(form.test_date)).format('MMM, DD yyyy') : null),
      'start_time': new FormControl(form ? form.start_time : null, Validators.required),
      'start_time_label': new FormControl(form ? form.start_time_label : null),
      'end_time': new FormControl(form ? form.end_time : null, Validators.required),
      'end_time_label': new FormControl(form ? form.end_time_label : null),
      'room': new FormControl(form ? +form.room : null, Validators.required),
      'quiz_id': new FormControl(form ? +form.quiz_id : null),
    });
  }

  onChangeTime(tag: string, item: any, index: number = -1): void {
    if (index === -1) {
      this.scheduleForm.controls[tag].setValue(new Date(item.time));
      this.scheduleForm.controls[`${tag}_label`].setValue(moment(new Date(item.time)).format('HH:mm'));
      return;
    }

    if (tag === 'start_time') {
      this.onGetScheduleForms().at(index).get(tag).setValue(new Date(item.time));
      this.onGetScheduleForms().at(index).get(`${tag}_label`).setValue(moment(new Date(item.time)).format('HH:mm'));
      return;
    }

    this.onGetScheduleForms().at(index).get(tag).setValue(new Date(item.time));
    this.onGetScheduleForms().at(index).get(`${tag}_label`).setValue(moment(new Date(item.time)).format('HH:mm'));
  }

  onChangeDate(tag: string, item: any, index: number = -1): void {
    if (index === -1) {
      this.scheduleForm.controls[tag].setValue(item);
      this.scheduleForm.controls[`${tag}_label`].setValue(moment(new Date(item)).format('MMM, DD yyyy'));
      return;
    }

    this.onGetScheduleForms().at(index).get(tag).setValue(item);
    this.onGetScheduleForms().at(index).get(`${tag}_label`).setValue(moment(new Date(item)).format('MMM, DD yyyy'));
  }

  onPopScheduleForm(index: number): void {
    this.onGetScheduleForms().removeAt(index);
    this.loading.quizIds.splice(index, 1);
    this.loading.quiz.splice(index, 1);
  }

  onPushScheduleForm(form: any = null): void {
    this.loading.quiz.push({
      save: false,
    });

    this.loading.quiz.push({
      save: false,
    });

    this.loading.quizIds.push({
      isExist: !!form?.quiz_id,
      quizId: form?.quiz_id ? form.quiz_id : null,
    });
    this.onGetScheduleForms().push(this.onNewScheduleForm(form));
  }

  getParticipants(): void {
    if (this.subscriber.candidate) {
      this.subscriber.candidate.unsubscribe();
    }
    this.loading.candidate = true;
    this.subscriber.candidate =
      this
        .admissionService
        .candidateFiltered({
          academic_year: this.scheduleForm.controls['academic_year'].value,
          school_level_id: this.scheduleForm.controls['school_level_id'].value,
          school_location_id: this.scheduleForm.controls['school_location_id'].value,
          batch_id: this.scheduleForm.controls['batch_id'].value,
        })
        .subscribe(res => {
          if (res.status) {
            const candidates = res.data;
            if (candidates.length > 0) {
              this.candidates.push(...candidates);
            }
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.candidate = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.candidate = false;
          this.ref.detectChanges();
        });
  }

  onNewCandidate(candidate: any = null): FormGroup {
    return new FormGroup({
      'candidate_id': new FormControl(candidate ? candidate.candidate_id : null, Validators.required),
      'form_number': new FormControl(candidate ? candidate.form_number : null),
      'student_name': new FormControl(candidate ? candidate.student_name : null),
      'gender': new FormControl(candidate ? candidate.gender : null),
      'date_of_birth': new FormControl(candidate ? candidate.date_of_birth : null),
    });
  }

  onSelectCandidate(items): void {
    this.selectedCandidates = [];
    this.selectedCandidates.push(...items.selected);
  }

  onChangeRoom(item, index): void {
    this.onGetScheduleForms().at(index).get('room').setValue(item ? +item.room_id : null);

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

  onChangeCriteria(item, index): void {
    this.onGetScheduleForms().at(index).get('criteria_id').setValue(item ? +item.criteria_id : null);

    this.onGetScheduleForms().at(index).get('assessment_id').setValue(null);
  }

  onChangeAssessment(item, index): void {
    this.onGetScheduleForms().at(index).get('assessment_id').setValue(item ? +item.assessment_id : null);
  }

  onCancel(): void {
    this.router.navigate([`../../`], {relativeTo: this.route});
  }

  processParticipants(): void {

    this.selectedCandidates.forEach(item => {
      const index = this.participants.init.findIndex(i => +i.candidate_id === +item.candidate_id);
      if (index === -1) {
        this.participants.create.push({
          ...item,
          schedule_id: this.id,
        });
      }
    });

    const arr = [];

    for (const candidate of this.participants.init) {
      const index = this.selectedCandidates.findIndex(i => +i.candidate_id === +candidate.candidate_id);
      if (index === -1) {
        arr.push(candidate);
      }
    }

    this.participants.delete = arr;

    // delete this.participants.init;
  }

  processCriterias(): void {
    this.criterias.create = this.onGetScheduleForms().value.filter(i => i.schedule_criteria_id === null);

    const arr = [];

    for (const criteria of this.criterias.update) {

      const index = this.onGetScheduleForms().value
        .filter(i => i.schedule_criteria_id !== null)
        .findIndex(i => i.schedule_criteria_id === criteria.schedule_criteria_id);

      if (index === -1) {
        this.criterias.delete.push(criteria);
      } else {
        arr.push(this.onGetScheduleForms().at(index).value);
      }


    }

    this.criterias.update = arr;

    delete this.criterias.init;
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
      const testDate = new Date(schedules[i].test_date);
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

    this.processParticipants();
    this.processCriterias();

    delete this.scheduleForm.value.criterias;
    delete this.scheduleForm.value.participants;

    this.loading.save = true;
    this.subscriber.save =
      this
        .admissionService
        .scheduleUpdate(this.id, {
          ...this.scheduleForm.value,
          participants: {
            create: this.participants.create,
            delete: this.participants.delete,
          },
          criterias: this.criterias,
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
              this.dialogService.open(this.quizListModal, {hasScroll: true});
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
        .subscribe(async res => {
          if (res.status) {
            this.toastr.success(code.success.data_saved, code.success.success);
            const data = res.data;
            this.loading.quizIds[idx].isExist = true;
            this.loading.quizIds[idx].quizId = data.quiz_id;
            this.newQuizId.push(+this.loading.quizIds[idx].quizId);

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
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.quiz[idx].save = false;
          this.ref.detectChanges();
        });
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

  async redirectToLMSTeacher(quizId): Promise<void> {
    const lmsTeacherProduct = this.tenantProducts.find((product: any) => +product.product_id === 8);
    const token = await this.authService.getToken().toPromise();

    // console.log('lmsTeacherProduct', lmsTeacherProduct);
    // console.log('token', token);

    const url = `${lmsTeacherProduct.url}/auth/login?token=${token}&source=auth&redirect_to=pages/quiz/${quizId}/edit`;
    window.open(url, '_blank');
  }

  me(): void {
    if (this.subscription.me) {
      this.subscription.me.unsubscribe();
    }

    this.subscription.me =
      this
        .authService
        .check()
        .subscribe(res => {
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

    this.subscription.tenant_products =
      this
        .tenantService
        .getTenantProducts(this.profile.tenant_uuid)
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

}
