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
      ) {}

      error = null;
      internalForm: FormGroup;
      candidateList = [];

    ngOnInit(): void {

    }

    ngOnChanges(changes: SimpleChanges): void {

    }

    onSubmit(): void {

    }

    onChangeAcademicYear(event: any): void {

    }

    onChangeSchoolLevelAndLocation(event: any): void {

    }

    onChangeBatch(event: any): void {

    }
}
