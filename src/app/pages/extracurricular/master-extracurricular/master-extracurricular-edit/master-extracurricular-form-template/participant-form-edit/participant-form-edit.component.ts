import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input, OnChanges,
  OnInit,
  Output, SimpleChanges,
  ViewChild,
} from '@angular/core';
import {FormBuilder, FormControl, FormGroup} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../../../../../@core/data/code';
import {ExtracurricularService} from '../../../../../../@core/api/extracurricular.service';
import {AcademicService} from '../../../../../../@core/api/academic.service';

@Component({
  selector: 'skr-participant-form-edit',
  templateUrl: './participant-form-edit.component.html',
  styleUrls: ['./participant-form-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ParticipantFormEditComponent implements OnInit, OnChanges {

  @ViewChild('taleExtracurricularParticipantList') tableParticipant: any;

  @Input()
  participantData = null;

  @Input()
  academicYear = null;

  @Input()
  schoolLevelId = null;

  @Input()
  schoolLocationId = null;

  @Input()
  yearLevelIds = null;

  @Output()
  onNext = new EventEmitter();

  @Output()
  onPrev = new EventEmitter();

  participant: FormGroup;

  exculRegistrationType = [
    {registration_name: 'ONLINE'},
    {registration_name: 'OFFLINE'},
  ];

  loading = {
    select_class: false,
    get_participant: false,
    participant: {},
  };

  subscriber = {
    select_class: null,
    get_classes: null,
    participants: null,
    participant: null,
  };

  datas = [];
  existingParticipants = [];
  newParticipants = [];

  studentCheckedAll = false;
  studentDisabledAll = false;
  totalParticipants = 0;

  participants = false;

  error = null;
  classes = [];
  reset = 0;
  exculId = null;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private formBuilder: FormBuilder,
    private exculService: ExtracurricularService,
    private academicService: AcademicService,
    private ref: ChangeDetectorRef,
  ) {
  }

  ngOnInit(): void {
    this.getParams();
    this.initForm();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (
      changes.academicYear
      || changes.schoolLevelId
      || changes.schoolLocationId
    ) {
      if (this.reset === 1) {
        this.existingParticipants = [];
        this.totalParticipants = 0;
        this.getClasses();
        this.patchExtracurricularParticipantData();
        this.getExtracurricularParticipants([]);
      }
      this.reset++;
    }
  }

  getParams(): void {
    this.route.params.subscribe(res => {
      this.exculId = +res.id;
    });
  }

  initForm(): void {
    this.participant = new FormGroup({
      maximum_participant: new FormControl(null),
      minimum_participant: new FormControl(null),
      registration_type: new FormControl(null),
      participants: new FormControl([]),
      class_id: new FormControl(null),
    });
  }

  getClasses(): void {
    if (
      !this.academicYear
      || !this.schoolLevelId
      || !this.schoolLocationId
    ) {
      return;
    }

    if (this.subscriber.get_classes) {
      this.subscriber.get_classes.unsubscribe();
    }

    this.loading.select_class = true;
    this.subscriber.get_classes =
      this
        .academicService
        .selectClassMasterExcul({
          academic_year: this.academicYear,
          school_level_id: this.schoolLevelId,
          school_location_id: this.schoolLocationId,
        })
        .subscribe(res =>  {
          if (res.status) {
            this.classes = res.data.slice();
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.select_class = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.select_class = false;
          this.ref.detectChanges();
        });
  }

  onChangeClass(item): void {
    let classNames = [];

    if (item) {
      classNames = item.map(i => i.classNames);
    }

    this.getExtracurricularParticipants(classNames);
  }

  patchExtracurricularParticipantData(): void {
    if (!this.participantData) {
      return;
    }

    this.participant.patchValue({
      maximum_participant: this.participantData.maximum_participant,
      minimum_participant: this.participantData.minimum_participant,
      registration_type: this.participantData.registration_type,
    });

    if (this.participantData.participants) {
      this.participantData.participants.forEach(participant => {
        this.existingParticipants.push(participant);
        this.totalParticipants++;
      });
    }

  }

  getExtracurricularParticipants(classNames): void {

    if (
      !this.academicYear
      || !this.schoolLocationId
    ) {
      return;
    }

    if (this.subscriber.participants) {
      this.subscriber.participants.unsubscribe();
    }

    this.loading.get_participant = true;
    this.subscriber.participants = this
      .academicService
      .getExculParticipants({
        academic_year: this.academicYear,
        school_location_id: this.schoolLocationId,
        class_names: classNames,
      })
      .subscribe(response => {
      if (response.status) {
        this.datas = [];
        this.datas = response.data;

        if (this.participantData.maximum_participant === this.totalParticipants) {
          this.studentCheckedAll = true;
        } else {
          this.studentCheckedAll = false;
        }

        if (this.existingParticipants.length > 0) {
          for (const participant of this.existingParticipants) {
            const index = this.datas.findIndex(i => +i.student_id === +participant.student_id);
            if (index !== -1) {
              this.datas.splice(index, 1);
            }
          }
          if (this.participantData.maximum_participant === this.totalParticipants) {
            this.datas.forEach(i => {
              i.checked = false;
              i.disabled = true;
            });
            this.studentCheckedAll = false;
            this.studentDisabledAll = true;
          } else {
            this.datas.forEach(i => {
              i.checked = false;
              i.disabled = false;
            });
          }
        }

        if (this.newParticipants.length > 0) {
          for (const participant of this.newParticipants) {
            const index = this.datas.findIndex(i => +i.student_id === +participant.student_id);
            if (index !== -1) {
              this.datas[index].checked = true;
            }
          }
          if (this.participantData.maximum_participant === this.totalParticipants) {
            this.datas.filter(i => i.checked === false).forEach(i => i.disabled  = true);
            this.studentCheckedAll = true;
          }
        }

      } else {
        this.error = response.message;
        this.toastr.danger(this.error);
      }
      this.loading.get_participant = false;
      this.ref.detectChanges();
    }, error => {
      this.error = code.error.internal_server_error;
      this.toastr.danger(this.error);
      this.loading.get_participant = false;
      this.ref.detectChanges();
    });
  }

  onClickDelete(item, index): void {
    this.participant.value.deleted_participants.push(this.participant.value.participants[index]);
    this.participant.value.participants.splice(index, 1);
  }

  checkParticipant(checked: boolean): void {
    this.participants = checked;
  }

  onSelectAllStudent(item): void {
    this.studentCheckedAll = item;
    if (item) {
      // max & min participant not null
      if (
        (this.participant.controls['minimum_participant'].value
        || this.participant.controls['maximum_participant'].value)
      ) {
        this.autoCheckedStudents();
        this.totalParticipants = this.participant.controls['maximum_participant'].value;
      } else {
        // max or min participant is null
        this.datas.forEach(i => {
          i.checked = true;
          i.disabled = false;
          this.newParticipants.push(i);
        });

        this.totalParticipants = this.newParticipants.length + this.existingParticipants.length;
      }
    } else {
      this.onResetCheckbox();
      this.newParticipants = [];
      this.totalParticipants = this.existingParticipants.length;
    }
  }

  autoCheckedStudents(): void {
    const maxParticipant = this.participant.controls['maximum_participant'].value - this.existingParticipants.length;
    let flag = 0;
    for (let i = 0; i < this.datas.length; i++) {
      if (maxParticipant === flag) {
        break;
      }
      // if checked, skip
      if (this.datas[i].checked === true) {
        continue;
      }

      this.newParticipants.push(this.datas[i]);
      this.datas[i].checked = true;
      flag++;
    }
    const disabledStudentChecked = this.datas.filter(i => i.checked === false);
    disabledStudentChecked.forEach(i => i.disabled = true);
  }

  onResetCheckbox(): void {
    this.datas.forEach(i => {
      i.checked = false;
      i.disabled = false;
    });
  }

  onSelectStudent(item, index): void {
    item ? this.totalParticipants++ : this.totalParticipants--;
    this.datas[index].checked = item;

    if (item) {
      this.newParticipants.push(this.datas[index]);
    } else {

      const participantIndex = this.newParticipants.findIndex(i => i.student_id === this.datas[index].student_id);
      if (index !== -1) {
        this.newParticipants.splice(participantIndex, 1);
      }

    }

    if (
      (this.participant.controls['minimum_participant'].value
        || this.participant.controls['maximum_participant'].value)
    ) {

      const maxParticipant = this.participant.controls['maximum_participant'].value;

      const currentParticipant = this.newParticipants.length + this.existingParticipants.length;

      if (maxParticipant === currentParticipant) {
        this.studentCheckedAll = true;
        this.studentDisabledAll = true;
        const disabledStudents = this.datas.filter(i => i.checked === false);
        disabledStudents.forEach(i => i.disabled = true);

      } else {
        this.studentCheckedAll = false;
        this.studentDisabledAll = false;
        const disabledStudents = this.datas.filter(i => i.checked === false);
        disabledStudents.forEach(i => i.disabled = false);
      }

    }
  }

  onRemoveParticipant(index): void {
    if (this.subscriber.participant) {
      this.subscriber.participant.unsubscribe();
    }

    this.loading.participant[index] = true;
    this.subscriber.participant =
    this
      .exculService
      .masterExtracurricularRemoveParticipant(this.exculId, this.existingParticipants[index].student_id)
      .subscribe(res => {
        if (res.status) {
          this.toastr.success(`Successfully remove ${this.existingParticipants[index].student_name}!`, code.success.success);
          this.existingParticipants.splice(index, 1);
          this.totalParticipants--;
          this.getExtracurricularParticipants([]);
        } else {
          this.error = res.message;
          this.toastr.danger(this.error, code.error.error);
        }
        this.loading.participant[index] = false;
        this.ref.detectChanges();
      }, err => {
        this.loading.participant[index] = false;
        this.error = code.error.internal_server_error;
        this.toastr.danger(this.error, code.error.error);
        this.ref.detectChanges();
      });

  }

  onClickPrev(): void {
    this.onPrev.emit(null);
  }

  onClickNext(): void {
    this.newParticipants.forEach(i => i.new = true);
    const participants = [...this.existingParticipants, ...this.newParticipants];
    this.participant.controls['participants'].setValue(participants);
    this.onNext.emit(this.participant.value);
  }

}
