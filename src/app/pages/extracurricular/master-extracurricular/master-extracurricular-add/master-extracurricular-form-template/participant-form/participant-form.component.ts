import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output, SimpleChanges,
} from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../../../../../@core/data/code';
import {ExtracurricularService} from '../../../../../../@core/api/extracurricular.service';
import {AcademicService} from '../../../../../../@core/api/academic.service';

@Component({
  selector: 'skr-participant-form',
  templateUrl: './participant-form.component.html',
  styleUrls: ['./participant-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ParticipantFormComponent implements OnInit, OnChanges {

  @Input()
  academicYear = null;

  @Input()
  schoolLevelId = null;

  @Input()
  schoolLocationId = null;

  @Output()
  onNext = new EventEmitter();

  @Output()
  onPrev = new EventEmitter();

  exculRegistrationType = [
    {registration_name: 'ONLINE'},
    {registration_name: 'OFFLINE'},
  ];

  loading = {
    get_classes: false,
    get_participant: false,
  };

  subscriber = {
    get_classes: null,
    get_class_member: null,
  };

  validation = {
    participants: true,
  };

  datas = [];
  participantDatas = [];

  studentCheckedAll = false;
  studentDisabledAll = false;
  totalParticipants = 0;

  participant: FormGroup;
  participants = false;
  selectedParticipantRow = {};
  classes = [];

  error = null;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private exculService: ExtracurricularService,
    private academicService: AcademicService,
    private ref: ChangeDetectorRef,
  ) {
  }

  ngOnInit(): void {
    this.initForm();
    this.getExtracurricularParticipants([]);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (
      changes.academicYear
      || changes.schoolLevelId
      || changes.schoolLocationId
    ) {
      this.getClasses();
      this.getExtracurricularParticipants([]);
    }
  }

  initForm(): void {
    this.participant = new FormGroup({
      maximum_participant: new FormControl(null),
      minimum_participant: new FormControl(null),
      registration_type: new FormControl(null),
      participants: new FormControl([]),
    });
  }

  onChangeClass(item): void {
    let classNames = [];

    if (item) {
      classNames = item.map(c => c.class_name);
    }

    this.getExtracurricularParticipants(classNames);
  }

  getClasses(): void {

    if (
      !this.academicYear
      || !this.schoolLocationId
      || !this.schoolLevelId
    ) {
      return;
    }

    if (this.subscriber.get_classes) {
      this.subscriber.get_classes.unsubscribe();
    }

    this.loading.get_classes = true;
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
          this.loading.get_classes = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.get_classes = false;
          this.ref.detectChanges();
        });
  }

  getExtracurricularParticipants(classNames): void {

    if (
      !this.academicYear
      || !this.schoolLocationId
    ) {
      return;
    }

    if (this.subscriber.get_class_member) {
      this.subscriber.get_class_member.unsubscribe();
    }

    this.loading.get_participant = true;
    this.subscriber.get_class_member =
      this
        .academicService
        .getExculParticipants({
          academic_year: this.academicYear,
          school_location_id: this.schoolLocationId,
          class_names: classNames,
        })
        .subscribe(res => {
          if (res.status) {
            this.datas = res.data;
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.get_participant = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.get_participant = false;
          this.ref.detectChanges();
        });
  }

  onSelectAllStudent(item): void {
    this.studentCheckedAll = item;
    if (item) {
      // max & min participant not null
      if (this.participant.controls['maximum_participant'].value || this.participant.controls['minimum_participant'].value) {
        this.autoCheckedStudents();
      } else {
        // max or min participant is null
        this.datas.forEach(i => {
          i.checked = true;
          i.disabled = false;
          this.participantDatas.push(i);
        });

        this.totalParticipants = this.datas.length;
      }
    } else {
      this.onResetCheckbox();
      this.participantDatas = [];
      this.totalParticipants = 0;
    }
  }

  autoCheckedStudents(): void {
    const minParticipant = this.participant.controls['minimum_participant'].value;
    const maxParticipant = this.participant.controls['maximum_participant'].value;
    let flag = 0;
    for (let i = 0; i < this.datas.length; i++) {
      if (maxParticipant === flag) {
        break;
      }
      // if checked, skip
      if (this.datas[i].checked === true) {
        continue;
      }

      this.participantDatas.push(this.datas[i]);
      this.datas[i].checked = true;
      flag++;
    }
    this.totalParticipants = this.participant.controls['maximum_participant'].value;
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
      this.participantDatas.push(this.datas[index]);
    } else {

      const participantIndex = this.participantDatas.findIndex(i => i.student_id === this.datas[index].student_id);
      if (index !== -1) {
        this.participantDatas.splice(participantIndex, 1);
      }

    }

    if (
      (this.participant.controls['minimum_participant'].value
        || this.participant.controls['maximum_participant'].value)
    ) {

      const maxParticipant = this.participant.controls['maximum_participant'].value;
      const checkedStudents = this.datas.filter(i => i.checked === true).length;

      if (maxParticipant === checkedStudents) {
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
    const studentIndex = this.datas.findIndex(i => i.student_id === this.participantDatas[index].student_id);
    if (studentIndex !== -1) {
      this.datas[studentIndex].checked = false;
    }

    this.totalParticipants--;
    this.participantDatas.splice(index, 1);
  }

  onChangeMinParticipant(): void {
    const minParticipant = this.participant.controls['minimum_participant'].value;
    if (minParticipant) {

      if (minParticipant > this.datas.length) {
        this.toastr.warning('The Minimum Number of Participants Exceeds The Number of Students!', code.warning.warning);
        this.validation.participants = false;
      } else {
        this.participantDatas = [];
        this.onResetCheckbox();
        this.autoCheckedStudents();
        this.validation.participants = true;
      }

    }
  }

  onChangeMaxParticipant(): void {
    const maxParticipant = this.participant.controls['maximum_participant'].value;
    if (maxParticipant) {

      if (maxParticipant > this.datas.length) {
        this.toastr.warning('The Maximum Number of Participants Exceeds The Number of Students!', code.warning.warning);
        this.validation.participants = false;
      } else {
        this.participantDatas = [];
        this.onResetCheckbox();
        this.autoCheckedStudents();
        this.validation.participants = true;
      }

    }
  }

  onClickPrev(): void {
    this.onPrev.emit(null);
  }

  onClickNext(): void {
    this.participant.controls['participants'].setValue(this.participantDatas);
    this.onNext.emit(this.participant.value);
  }

}
