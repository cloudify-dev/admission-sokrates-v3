import { ChangeDetectorRef, Component, Input, OnDestroy, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule  } from '@angular/forms';
import { NbToastrService } from '@nebular/theme';
import { Subscription } from 'rxjs';
import { PersonnelService } from '../../../@core/api/personnel.service';
import {saveAs} from 'file-saver';

@Component({
  selector: 'skr-export-personnel-data',
  templateUrl: './export-personnel-data.component.html',
  styleUrls: ['./export-personnel-data.component.scss'],
})
export class ExportPersonnelDataComponent implements OnInit, OnDestroy {

  allHeaderChecked = false;
  checkboxGroup: FormGroup;
  submittedValue: any;
  subscription: Subscription;

  @Input() paramData = null;
  @Input() active = null;
  @Input() search = null;

  public checkboxes: Array<any> = [
    {name: 'SCHOOL LOCATION', value: 'school_location'},
    {name: 'STAFF NAME', value: 'staff_name'},
    {name: 'PERSONNEL ID', value: 'personnel_id'},
    {name: 'POSITION', value: 'position'},
    {name: 'TEACHING ROLE', value: 'teaching_role'},
    {name: 'GENDER', value: 'gender'},
    {name: 'RELIGION', value: 'religion'},
    {name: 'PLACE OF BIRTH', value: 'place_of_birth'},
    {name: 'D.O.B', value: 'date_of_birth'},
    {name: 'EMAIL', value: 'email'},
    {name: 'PHONE', value: 'phone_number'},
    {name: 'CELLULAR', value: 'cellular_number'},
    {name: 'JOIN DATE', value: 'join_date_to_school'},
    {name: 'MARITAL STATUS', value: 'marital_status'},
    {name: 'ID NUMBER', value: 'identification_number'},
    {name: 'KITAS', value: 'kitas'},
    {name: 'KITAS EXP DATE', value: 'kitas_expired_date'},
    {name: 'PASSPORT', value: 'passport'},
    {name: 'PASSPORT EXP DATE', value: 'passport_expired_date'},
    {name: 'DEPARTMENT', value: 'department'},
    {name: 'STATUS', value: 'active'},
    {name: 'ADDRESS', value: 'address'},
  ];


  constructor(
    private personnelService: PersonnelService,
    // private modalService: NgbModal,
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
    private fb: FormBuilder,
  ) { }



  ngOnInit() {
    this.checkboxGroup = this.fb.group({
      checkboxes: this.fb.array(this.checkboxes.map(x => false)),
      // Form Array to set default values
      // checkboxes: this.fb.array(this.checkboxes.map(x => this.defaultValues.includes(x.value) ? x.value : null))
    });

    const checkboxControl = (this.checkboxGroup.controls.checkboxes as FormArray);
    this.subscription = checkboxControl.valueChanges.subscribe(checkbox => {
      checkboxControl.setValue(
        checkboxControl.value.map((value, i) => value ? this.checkboxes[i].value : false),
        { emitEvent: false },
      );
    });
  }



  onCheckAllHeader($event) {
    this.allHeaderChecked = $event;
  }

  submit() {

    const checkboxControl = (this.checkboxGroup.controls.checkboxes as FormArray);
    const formValue = {
      ...this.checkboxGroup.value,
      checkboxes: checkboxControl.value.filter(value => !!value),
    };
    this.submittedValue = formValue;

    this.personnelService.exportExcel({
      school_location_id: this.paramData.school_location_id || null,
      active: this.active || true,
      search: this.search.value || null,
      choices: this.submittedValue,
    }).subscribe(response => {
      saveAs(response, 'select-staff.xlsx');
      this.ref.markForCheck();
      }, err => {
        this.toastr.danger(err);
        this.ref.markForCheck();
      });
  }

  close () {
    // this.modalService.dismissAll();
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
