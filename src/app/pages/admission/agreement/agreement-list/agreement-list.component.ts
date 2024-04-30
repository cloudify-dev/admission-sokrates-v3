import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  ViewChild,
} from '@angular/core';
import {FormArray, FormControl, FormGroup} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import { AuthService } from '../../../../@core/api/auth.service';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../../../@core/data/code';
import {AdmissionService} from '../../../../@core/api/admission.service';
import {AdmissionAgreementModel} from '../../../../@core/data/admission-agreement';
import {PagedData, PageInfo, PageParam} from '../../../../@core/data/page';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {Observable, Subscription} from 'rxjs';
import {map} from 'rxjs/operators';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import * as moment from 'moment';
import {
  PERMISSION_ADMISSION_AGREEMENT_ADD,
  PERMISSION_ADMISSION_AGREEMENT_EDIT,
  PERMISSION_ADMISSION_AGREEMENT_REMOVE,
  PERMISSION_ADMISSION_AGREEMENT_VIEW,
} from '../../../../@core/data/permissions';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'skr-agreement-list',
  templateUrl: './agreement-list.component.html',
  styleUrls: ['./agreement-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AgreementListComponent implements OnInit {

  @ViewChild('modalViewBatchDetail') modalViewBatchDetail: any;
  @ViewChild('tableBatchList') table: any;

  pageParam = new PageParam({
    sorts: [
      {prop: 'school_location_name', dir: SortDirection.asc},
      {prop: 'batch_name', dir: SortDirection.asc},
      {prop: 'start_datetime', dir: SortDirection.asc},
      {prop: 'end_datetime', dir: SortDirection.asc},
    ],
  });

  loading = {
    view: false,
    delete: {},
    page: false,
    buttonStatus: {},
    buttonEdit: {},
    checkParticipant: {},
  };

  subscription = {
    list: null,
    delete: null,
    check: null,
  };

  permissions = {
    add: PERMISSION_ADMISSION_AGREEMENT_ADD,
    edit: PERMISSION_ADMISSION_AGREEMENT_EDIT,
    delete: PERMISSION_ADMISSION_AGREEMENT_REMOVE,
    view: PERMISSION_ADMISSION_AGREEMENT_VIEW,
  };

  error = null;
  rows: Array<any> = [];
  cache = {};
  sortType = SortType;
  search: FormControl = new FormControl(null);
  searchSubscription: Subscription;
  paramForm: FormGroup;
  batchForm: FormGroup;
  modalRef;
  participants: Array<any>;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    public auth: AuthService,
    private modal: NgbModal,
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
  ) { }

  ngOnInit(): void {
    this.initParamForm();
    // this.initBatchForm();
  }

  initParamForm(): void {
    this.paramForm = new FormGroup({
      'academic_year_val': new FormControl(null),
      'school_location_id': new FormControl(null),
      'school_level_id': new FormControl(null),
    });
  }

  onChangeAcademicYear(item) {
    this.paramForm.controls['academic_year_val'].markAsTouched();
    this.paramForm.controls['academic_year_val'].setValue(item ? item.academic_year_val : null);

    this.paramForm.controls['school_level_id'].setValue(null);
    this.paramForm.controls['school_location_id'].setValue(null);

    // this.setPage(null, true);
  }
  onChangeSchoolLevelAndLocation(item) {
    this.paramForm.controls['school_location_id'].markAsTouched();
    this.paramForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);

    this.paramForm.controls['school_level_id'].markAsTouched();
    this.paramForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);

    // this.setPage(null, true);
  }

}
