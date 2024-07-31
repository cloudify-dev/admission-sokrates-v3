import {
    ChangeDetectionStrategy,
    ChangeDetectorRef,
    Component, Input, OnChanges,
    OnInit,
    SimpleChanges,
    ViewChild,
  } from '@angular/core';
  import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
  import {NbMenuService, NbToastRef, NbToastrService} from '@nebular/theme';
  import {ActivatedRoute, Router} from '@angular/router';
  import {AuthService} from '../../../../@core/api/auth.service';
  import {debounceTime, filter, map} from 'rxjs/operators';
  import {PagedData, PageInfo, PageParam} from '../../../../@core/data/page';
  import {SortDirection, SortType} from '@swimlane/ngx-datatable';
  import {Observable} from 'rxjs';
  import {AdmissionService} from '../../../../@core/api/admission.service';
  import {code} from '../../../../@core/data/code';
  import {AdmissionCandidateModel} from '../../../../@core/data/admission-candidate';
  import {NgbModal} from '@ng-bootstrap/ng-bootstrap';
  import {FileService} from '../../../../@core/utils/file.service';
  import {
    PERMISSION_WAITING_LIST_VIEW,
    PERMISSION_WAITING_LIST_EDIT,
    PERMISSION_WAITING_LIST_ADD,
    PERMISSION_WAITING_LIST_DELETE,
    PERMISSION_ADMISSION_CANDIDATE_EXPORT,
  } from '../../../../@core/data/permissions';
  import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'skr-waiting-list-add',
  templateUrl: './waiting-list-add.component.html',
  styleUrls: ['./waiting-list-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WaitingListAddComponent implements OnInit, OnChanges {

    constructor(
        private ref: ChangeDetectorRef,
        private router: Router,
        private route: ActivatedRoute,
        private toastr: NbToastrService,
        private fb: FormBuilder,
        private translate: TranslateService,
        public authService: AuthService,
        private admissionService: AdmissionService,
      ) {}

    error = null;
    internalForm: FormGroup;
    candidateList = [];
    item = null;
    selected = [];
    students = [];
    destinations = [];

    ngOnInit(): void {
        this.initInternalForm();
    }

    initInternalForm(): void {
        this.internalForm = new FormGroup({
            academic_year: new FormControl(null, Validators.required),
            school_level_id: new FormControl(null, Validators.required),
            school_location_id: new FormControl(null, Validators.required),
            batch_id: new FormControl(null, Validators.required),
        });
        this.ref.detectChanges();
    }

    ngOnChanges(changes: SimpleChanges): void {

    }

    onSubmit(): void {

    }

    onChangeAcademicYear(item: any): void {
        this.internalForm.controls['academic_year'].markAsTouched();
        this.internalForm.controls['academic_year'].setValue(item ? item.academic_year_val : null);
        this.internalForm.controls['school_location_id'].setValue(null);
        this.internalForm.controls['school_level_id'].setValue(null);
        this.internalForm.controls['batch_id'].setValue(null);
        this.item = null;
    }

    onChangeSchoolLevelAndLocation(item: any): void {
        this.internalForm.controls['school_location_id'].markAsTouched();
        this.internalForm.controls['school_location_id'].setValue(item ? +item.school_location_id : null);

        this.internalForm.controls['school_level_id'].markAsTouched();
        this.internalForm.controls['school_level_id'].setValue(item ? +item.school_level_id : null);

        this.destinations = [];
        this.students = [];
        this.selected = [];
        this.item = null;
    }

    onChangeBatch(item: any): void {
        this.internalForm.controls['batch_id'].setValue(item ? +item.batch_id : null);
        try {
            this.admissionService.getListWaitingListCandidate(this.internalForm.value).subscribe((res: any) => {
                if (res.status) {
                    if (res.data) {
                        this.candidateList = res.data;
                    } else {
                        this.candidateList = [];
                    }
                } else {
                    this.toastr.danger(res.message, code.error.error);
                }
            });

            this.ref.detectChanges();
        } catch (error) {
            this.toastr.danger(code.error.internal_server_error, code.error.error);
        }
    }
}
