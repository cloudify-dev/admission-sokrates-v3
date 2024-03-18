import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'skr-master-registration-add',
  templateUrl: './master-registration-add.component.html',
  styleUrls: ['./master-registration-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MasterRegistrationAddComponent implements OnInit {

  createForm: FormGroup;

  constructor() { }

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.createForm = new FormGroup({
      field_name: new FormControl(null, Validators.required),
      is_mandatory: new FormControl(false),
      is_permanent: new FormControl(false),
      is_Student: new FormControl(false),
      is_parent: new FormControl(false),
      is_sibling: new FormControl(false),
      input_type: new FormControl(null),
      section_type: new FormControl(null),
    });
  }
}
