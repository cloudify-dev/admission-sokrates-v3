import {Component, Input, OnInit, Output} from '@angular/core';
import {AcademicService} from '../../../../@core/api/academic.service';
import {Observable} from 'rxjs';
import {map} from 'rxjs/operators';
import {code} from '../../../../@core/data/code';
import {NbToastrService} from '@nebular/theme';
import { EventEmitter } from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';

@Component({
  selector: 'skr-academic-data-class',
  templateUrl: './academic-data-class.component.html',
  styleUrls: ['./academic-data-class.component.scss'],
})
export class AcademicDataClassComponent implements OnInit {

  @Input()
  loading = false;

  @Output()
  onNext = new EventEmitter();

  @Output()
  onPrev = new EventEmitter();

  error = null;

  classAllocationForm: FormGroup;

  constructor(
    private academicService: AcademicService,
    private toastr: NbToastrService,
  ) { }

  ngOnInit(): void {
    this.initForm();
  }

  initForm() {
    this.classAllocationForm = new FormGroup({

    });
  }

  onClickNext() {
    this.onNext.emit(this.classAllocationForm.value);
  }

  onClickPrev() {
    this.onPrev.emit(null);
  }

  markAsTouched(formControl) {
    this.classAllocationForm.controls[formControl].markAsTouched();
  }
}
