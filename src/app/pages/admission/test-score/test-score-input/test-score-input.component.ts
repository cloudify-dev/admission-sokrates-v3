import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { FormArray, FormControl, FormGroup } from '@angular/forms';
import { AdmissionService } from '../../../../@core/api/admission.service';
import { NbToastrService } from '@nebular/theme';
import { ActivatedRoute, Router } from '@angular/router';
import { code } from '../../../../@core/data/code';
import { TranslateService } from '@ngx-translate/core';
import { ProgressBarModule } from 'angular-progress-bar';
import { AuthService } from '../../../../@core/api/auth.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'skr-test-score-input',
  templateUrl: './test-score-input.component.html',
  styleUrls: ['./test-score-input.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TestScoreInputComponent implements OnInit {
  error = {
    test_input_score: 'No Candidate Found',
  };

  loading = {
    participant: false,
    save: false,
    lmst_score_sync: false,
  };

  subscription = {
    participant: null,
    save: null,
    me: null,
    waitingList: null,
    lmst_score_sync: null,
  };

  form: FormGroup;
  status = [
    { label: 'PASS', value: true },
    { label: 'NOT PASS', value: false },
  ];
  data = [
    {
      candidate_id: 1,
      candidate_name: 'Ahmad',
      batch_id: 123,
      scores: [
        {
          candidate_id: 1,
          schedule_participant_id: 1,
          schedule_criteria_id: 1,
          assessment_id: 138,
          result_id: 1,
          test_result: false,
          score_id: 1,
          test_score: 70,
        },
      ],
    },
  ];
  rows = [];
  columns = [];
  scores = [];
  batchData = [];
  percentage = 0;
  disabled = false;
  acceptedCount = 0;
  yearLevelsOriginal = [];
  yearLevels = [[], []];
  criteriaColumnIndexMapping = [];

  constructor(
    private ref: ChangeDetectorRef,
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private router: Router,
    private route: ActivatedRoute,
    private translate: TranslateService,
    private progressBar: ProgressBarModule,
  ) {}

  ngOnInit(): void {
    this.initForm();
  }

  initForm() {
    this.form = new FormGroup({
      academic_year: new FormControl(null),
      angkatan: new FormControl(null),
      school_level_id: new FormControl(null),
      school_location_id: new FormControl(null),
      batch_id: new FormControl(null),
      enable_year_level_batch_quota: new FormControl(false),
      enroll_year_level_id: new FormControl(null),
    });
  }

  onChangeAcademicYear(item: any): void {
    this.form.controls['academic_year'].setValue(item ? item.academic_year_val : null);

    this.form.controls['school_location_id'].setValue(null);
    this.form.controls['school_level_id'].setValue(null);
    this.form.controls['batch_id'].setValue(null);
  }

  onChangeSchoolLevelAndLocation(item: any): void {
    this.form.controls['school_location_id'].setValue(item ? item.school_location_id : null);
    this.form.controls['school_level_id'].setValue(item ? item.school_level_id : null);

    this.form.controls['batch_id'].setValue(null);
  }

  onChangeBatch(item: any): void {
    this.form.controls['batch_id'].setValue(item ? item.batch_id : null);
    this.getParticipants();
  }

  onChangeScore(item: any, candidateIndex: number, scoreIndex: number): void {
    this.rows[candidateIndex].scores[scoreIndex].test_score = item;
  }

  onChangeComment(item: any, candidateIndex: number): void {
    this.rows[candidateIndex].notes = item ? item.target.value : null;
    return;
  }

  onChangeResult(item: any, candidateIndex: number): void {
    const previousValue = this.rows[candidateIndex].test_result;

    if (!item && previousValue === false) {
      return;
    }

    this.rows[candidateIndex].test_result = item ? item.value : null;

    // intinya, ini validasi kalau ngga ada max_accepted, maka stepnya sampai di sini saja, tidak perlu dilanjutkan ke bawah
    // validasi kalau tidak ada max_accepted dan max_register
    if (this.batchData[0].max_accepted === null && this.batchData[0].max_register === null) {
      return;
    } else if (
      // validasi kalau tidak ada max_accepted tapi ada max_register dan value dari max_register tidak sama dengan 0
      this.batchData[0].max_accepted === null &&
      this.batchData[0].max_register !== null &&
      this.batchData[0].max_register > 0
    ) {
      return;
    }

    // kalau ternyata ada max_accepted tapi value dari item yang dipilih itu undefined
    if (typeof item === 'undefined') {
      // kurangi 1 acceptedCount, artinya itu dideselect
      this.acceptedCount--;

      // recalculate percentage
      this.percentage = (this.acceptedCount / this.batchData[0].max_accepted) * 100;

      // validasi kalau batchnya per year level
      if (this.yearLevelsOriginal.length > 0) {
        // reset value array
        this.yearLevels = [[], []];
        const currentCandidate = this.rows[candidateIndex];

        // validasi dulu yang originalnya
        const findYearLevelOriginalIndex =
          this.yearLevelsOriginal.findIndex(
            (yearLevel: any) => yearLevel.year_level_id === +currentCandidate.enroll_year_level_id,
          ) ?? -1;

        // kalau ketemu indexnya
        if (findYearLevelOriginalIndex !== -1) {
          this.yearLevelsOriginal[findYearLevelOriginalIndex].accepted_count--;

          this.yearLevelsOriginal[findYearLevelOriginalIndex].percentage =
            (+this.yearLevelsOriginal[findYearLevelOriginalIndex].accepted_count /
              +this.yearLevelsOriginal[findYearLevelOriginalIndex].max_accepted) *
            100;

          // validasi kalau ternyata di year level itu sudah full untuk accepted quotanya (percentage = 100)
          if (this.yearLevelsOriginal[findYearLevelOriginalIndex].percentage === 100) {
            this.rows.map((candidate: any) => {
              if (
                +candidate.enroll_year_level_id === +this.yearLevelsOriginal[findYearLevelOriginalIndex].year_level_id
              ) {
                candidate.can_change_result = false;
                candidate.candidate_year_level_is_full = true;
              }
            });
          } else {
            this.rows.map((candidate: any) => {
              if (
                +candidate.enroll_year_level_id === +this.yearLevelsOriginal[findYearLevelOriginalIndex].year_level_id
              ) {
                candidate.can_change_result = true;
                candidate.candidate_year_level_is_full = false;
              }
            });
          }

          // validasi khusus untuk year level yang lebih dari 3
          if (this.yearLevelsOriginal.length > 3) {
            const yearLevelLength = this.yearLevelsOriginal.length;
            let index = 0;
            this.yearLevelsOriginal.forEach((yearLevel: any) => {
              if (index < Math.round(yearLevelLength / 2)) {
                this.yearLevels[0].push(yearLevel);
              } else {
                this.yearLevels[1].push(yearLevel);
              }

              index++;
            });
          }
        } else {
          // kalau ngga ketemu, kasih toastr error dan langsung return
          this.toastr.danger('Failed to find year level index.', code.error.error);
          return;
        }
      }

      this.rows[candidateIndex].test_result = false;
      return;
    }

    const afterValue = this.rows[candidateIndex].test_result;

    if ((previousValue === false && afterValue === null) || (previousValue === null && afterValue === false)) {
      return;
    } else {
      if (item && item.value === true) {
        this.acceptedCount++;
      } else {
        if (this.acceptedCount > 0) {
          this.acceptedCount--;
        }
      }

      this.percentage = (this.acceptedCount / this.batchData[0].max_accepted) * 100;

      // validasi kalau batchnya per year level
      if (this.yearLevelsOriginal.length > 0) {
        // reset value array
        this.yearLevels = [[], []];
        const currentCandidate = this.rows[candidateIndex];

        // validasi dulu yang originalnya
        const findYearLevelOriginalIndex =
          this.yearLevelsOriginal.findIndex(
            (yearLevel: any) => yearLevel.year_level_id === +currentCandidate.enroll_year_level_id,
          ) ?? -1;

        if (findYearLevelOriginalIndex !== -1) {
          if (item && item.value === true) {
            this.yearLevelsOriginal[findYearLevelOriginalIndex].accepted_count++;
          } else {
            if (this.yearLevelsOriginal[findYearLevelOriginalIndex].accepted_count > 0) {
              this.yearLevelsOriginal[findYearLevelOriginalIndex].accepted_count--;
            }
          }

          this.yearLevelsOriginal[findYearLevelOriginalIndex].percentage =
            (+this.yearLevelsOriginal[findYearLevelOriginalIndex].accepted_count /
              +this.yearLevelsOriginal[findYearLevelOriginalIndex].max_accepted) *
            100;

          if (this.yearLevelsOriginal[findYearLevelOriginalIndex].percentage === 100) {
            this.rows.map((candidate: any) => {
              if (
                candidate.enroll_year_level_id === +this.yearLevelsOriginal[findYearLevelOriginalIndex].year_level_id
              ) {
                candidate.can_change_result = false;
                candidate.candidate_year_level_is_full = true;
              }
            });
          } else {
            this.rows.map((candidate: any) => {
              if (
                candidate.enroll_year_level_id === +this.yearLevelsOriginal[findYearLevelOriginalIndex].year_level_id
              ) {
                candidate.can_change_result = true;
                candidate.candidate_year_level_is_full = false;
              }
            });
          }

          // validasi khusus untuk year level yang lebih dari 3
          if (this.yearLevelsOriginal.length > 3) {
            const yearLevelLength = this.yearLevelsOriginal.length;
            let index = 0;
            this.yearLevelsOriginal.forEach((yearLevel: any) => {
              if (index < Math.round(yearLevelLength / 2)) {
                this.yearLevels[0].push(yearLevel);
              } else {
                this.yearLevels[1].push(yearLevel);
              }

              index++;
            });
          }
        }
      }
    }
  }

  getParticipants(): void {
    if (!this.form.controls['batch_id'].value) {
      return;
    }

    this.criteriaColumnIndexMapping = [];
    this.ref.detectChanges();

    if (this.subscription.participant) {
      this.subscription.participant.unsubscribe();
    }

    this.loading.participant = true;
    this.subscription.participant = this.admissionService.scoreParticipants(this.form.value).subscribe(
      (res) => {
        if (res.status) {
          this.batchData = res.data?.batchData || [];

          // Modifikasi rows untuk menangani scores yang kosong
          // this.rows = (res.data?.rows || []).map((row) => {
          //   if (!row.scores || row.scores.length === 0) {
          //     row.scores = [
          //       {
          //         is_waiting_list: false,
          //         test_score: null,
          //         score_updated: false,
          //         criteria_id: this.columns[0]?.criteria_id, // ambil criteria_id pertama jika ada
          //       },
          //     ];
          //   }

          //   return row;
          // });

          this.rows = res.data?.rows || [];

          // mapping lagi row.scoresnya supaya jumlahnya sama seperti columns
          if (res.data?.columns.length > 0) {
            this.rows.forEach((row: any) => {
              // const filteredScoresByColumns = res.data?.columns.filter(
              //   (column: any) => !row.scores.some((score: any) => +score.criteria_id === +column.criteria_id),
              // );

              // console.log('filteredScoresByColumns', filteredScoresByColumns);

              // filter lagi filteredScoresByColumns dengan assessment_id
              res.data?.columns.forEach((filteredScore: any) => {
                const filteredAssessments = filteredScore.assessments.filter(
                  (assessment: any) =>
                    !row.scores.some((score: any) => +score.assessment_id === +assessment.assessment_id),
                );

                row.scores = row.scores.concat(...filteredAssessments);
              });

              // make sure buat sort by ASCENDING
              // sort by assessment_id dulu
              row.scores = row.scores.sort((a: any, b: any) => +a.assessment_id - +b.assessment_id);

              // baru sort by criteria_id
              row.scores = row.scores.sort((a: any, b: any) => +a.criteria_id - +b.criteria_id);
            });
          }

          // Modifikasi rows untuk menangani scores yang kosong
          this.columns = res.data?.columns || [
            {
              criteria_id: 0,
            },
          ];

          // make sure buat sort by ASCENDING
          // sort by assessment_id dulu
          this.columns.forEach((column: any) => {
            column.assessments = column.assessments.sort((a: any, b: any) => +a.assessment_id - +b.assessment_id);
          });

          // baru sort by criteria_id
          this.columns = this.columns.sort((a: any, b: any) => +a.criteria_id - +b.criteria_id);

          if (this.batchData[0].max_accepted !== null && this.batchData[0].max_accepted > 0) {
            this.acceptedCount = this.batchData[0].accepted;
            this.percentage = (this.acceptedCount / this.batchData[0].max_accepted) * 100;
          }

          // validasi kalau batchnya per year level
          if (this.batchData[0].year_levels.length > 0) {
            // inisiasi percentage dan accepted_count
            this.batchData[0].year_levels.forEach((yearLevel: any) => {
              // set nilai accepted ke accepted_count
              yearLevel.accepted_count = yearLevel.accepted;
              yearLevel.percentage = (+yearLevel.accepted_count / +yearLevel.max_accepted) * 100;
            });

            // langsung set ke this.yearLevelsOriginal
            this.yearLevelsOriginal = this.batchData[0].year_levels;

            // validasi untuk semua year level kalau persentasenya sudah 100
            this.yearLevelsOriginal.forEach((yearLevel) => {
              if (yearLevel.percentage === 100) {
                // kalau udah 100, set supaya candidate lain tidak bisa diinput lagi statusnya
                this.rows.map((candidate: any) => {
                  if (candidate.enroll_year_level_id === +yearLevel.year_level_id) {
                    candidate.can_change_result = false;
                    candidate.candidate_year_level_is_full = true;
                  }
                });
              } else {
                // kalau belum 100, set supaya semua candidate bisa diinput lagi statusnya
                this.rows.map((candidate: any) => {
                  if (candidate.enroll_year_level_id === +yearLevel.year_level_id) {
                    candidate.can_change_result = true;
                    candidate.candidate_year_level_is_full = false;
                  }
                });
              }
            });

            // validasi khusus untuk year level yang lebih dari 3
            if (this.yearLevelsOriginal.length > 3) {
              const yearLevelLength = this.yearLevelsOriginal.length;
              let index = 0;
              this.yearLevelsOriginal.forEach((yearLevel: any) => {
                if (index < Math.round(yearLevelLength / 2)) {
                  this.yearLevels[0].push(yearLevel);
                } else {
                  this.yearLevels[1].push(yearLevel);
                }

                index++;
              });
            }
          }
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.participant = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.loading.participant = false;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
      },
    );
  }

  onCancel(): void {
    this.router.navigate([`../`], { relativeTo: this.route });
  }

  onSave(): void {
    let isAllowed = true;
    if (this.subscription.save) {
      this.subscription.save.unsubscribe();
    }
    this.loading.save = true;

    if (this.batchData[0].max_accepted !== null && this.batchData[0].max_accepted > 0) {
      if (this.acceptedCount > this.batchData[0].max_accepted) {
        isAllowed = false;
        this.toastr.danger('Max. Accepted Quota exceeds', code.error.error);
        this.loading.save = false;
      }
    }

    if (isAllowed) {
      this.subscription.save = this.admissionService
        .saveScore({
          ...this.form.value,
          participants: this.rows,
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
            this.loading.save = false;
            this.toastr.danger(code.error.internal_server_error, code.error.error);
            this.ref.detectChanges();
          },
        );
    }
  }

  onAddToWaitingList(candidateIndex: number): void {
    // buat konfirmasi swal dulu
    Swal.fire({
      title: this.translate.instant('other.menu_admission.test_score.waiting_list_confirmation_title'),
      text: this.translate.instant('other.menu_admission.test_score.waiting_list_confirmation_text'),
      icon: 'warning',
      confirmButtonColor: '#3085d6',
      confirmButtonText: this.translate.instant('other.menu_admission.test_score.waiting_list_confirmation_button'),
      showCancelButton: true,
      cancelButtonColor: '#d33',
      cancelButtonText: this.translate.instant('other.menu_admission.test_score.waiting_list_confirmation_cancel'),
      reverseButtons: true,
    }).then((result) => {
      if (result.isConfirmed) {
        if (this.subscription.waitingList) {
          this.subscription.waitingList.unsubscribe();
        }

        this.subscription.waitingList = this.admissionService.addToWaitingList(this.rows[candidateIndex]).subscribe(
          (res) => {
            if (res.status) {
              // pop up swal, kalo pencet ok, refresh participants
              Swal.fire(
                this.translate.instant('other.menu_admission.test_score.waiting_list_confirmation_success'),
                this.translate.instant('other.menu_admission.test_score.waiting_list_confirmation_success_text'),
                'success',
              ).then(() => {
                this.getParticipants();
              });
            } else {
              Swal.fire(
                this.translate.instant('other.menu_admission.test_score.waiting_list_confirmation_error_title'),
                res.message,
                'error',
              );
            }
          },
          (err) => {
            Swal.fire('Error', code.error.internal_server_error, 'error');
          },
        );
      }
    });
  }

  onClickLmstScoreSync() {
    if (this.subscription.lmst_score_sync) {
      this.subscription.lmst_score_sync.unsubscribe();
    }

    this.loading.lmst_score_sync = true;

    this.subscription.lmst_score_sync = this.admissionService
      .lmstScoreSync({
        ...this.form.value,
      })
      .subscribe(
        (res) => {
          if (res.status) {
            this.toastr.success(code.success.data_saved, code.success.success);
            this.getParticipants();
          } else {
            this.toastr.danger(res.message, code.error.error);
          }

          this.loading.lmst_score_sync = false;
          this.ref.detectChanges();
        },
        (err) => {
          this.loading.lmst_score_sync = false;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        },
      );
  }
}
