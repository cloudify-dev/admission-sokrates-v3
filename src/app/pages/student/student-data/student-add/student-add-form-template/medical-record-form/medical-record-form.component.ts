import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
} from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {StudentDataService} from '../../../../../../@core/api/student-data.service';
import {ActivatedRoute, Router} from '@angular/router';
import {NbDialogService, NbToastrService} from '@nebular/theme';
import {FileService} from '../../../../../../@core/utils/file.service';

@Component({
  selector: 'skr-medical-record-form',
  templateUrl: './medical-record-form.component.html',
  styleUrls: ['./medical-record-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MedicalRecordFormComponent implements OnInit {

  @Input()
  medicalRecordFormGroup: FormGroup;

  @Output()
  medicalRecordFormGroupChange = new EventEmitter<FormGroup>();

  loading = false;

  @Output()
  onNext = new EventEmitter();

  @Output()
  onPrev = new EventEmitter();


  constructor(
    private studentDataService: StudentDataService,
    private ref: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
    private dialogService: NbDialogService,
    private toastr: NbToastrService,
    private fileService: FileService,
  ) {
  }

  ngOnInit(): void {
    this.loading = true;
    this.initForm();

    this.medicalRecordFormGroup.statusChanges
      .subscribe(res => {
        this.medicalRecordFormGroupChange.emit(this.medicalRecordFormGroup);
      });
  }

  initForm() {
    this.medicalRecordFormGroup = new FormGroup({
      student_blood_type: new FormControl(null),
      student_has_limited_physical_activity: new FormControl(false),
      desc_has_limited_physical_activity: new FormControl(null),
      student_has_special_equipment_needs: new FormControl(false),
      desc_has_special_equipment_needs: new FormControl(null),
      student_has_sensitive: new FormControl(false),
      desc_has_sensitive: new FormControl(null),
      student_has_regular_consumption: new FormControl(false),
      desc_has_regular_consumption: new FormControl(null),
      student_has_related_surgeries: new FormControl(false),
      desc_has_related_surgeries: new FormControl(null),
      student_has_other_concern: new FormControl(false),
      desc_has_other_concern: new FormControl(null),
    });
    this.loading = false;
  }

  onClickPrev() {
    this.onPrev.emit(null);
  }

  onClickNext() {
    this.onNext.emit(true);
  }

  onBloodTypesChanged(event) {
    this.medicalRecordFormGroup.patchValue({
      student_blood_type: event.blood_type_name,
    });
  }
}
