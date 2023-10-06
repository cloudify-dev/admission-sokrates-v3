import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import {AcademicService} from '../../../../@core/api/academic.service';
import {Observable, Subscription} from 'rxjs';
import {map} from 'rxjs/operators';
import {code} from '../../../../@core/data/code';
import {NbTabComponent, NbToastrService} from '@nebular/theme';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {PagedData, PageInfo, PageParam} from '../../../../@core/data/page';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import 'rxjs/add/operator/debounceTime';
import {SchoolModel} from '../../../../@core/data/school';
import {SchoolLevelModel} from '../../../../@core/data/school-level';
import {MasterSubjectModel} from '../../../../@core/data/master-subjects';
import {AuthService} from '../../../../@core/api/auth.service';

@Component({
  selector: 'skr-academic-data-subject',
  templateUrl: './academic-data-subject.component.html',
  styleUrls: ['./academic-data-subject.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AcademicDataSubjectComponent implements OnInit, OnDestroy, OnChanges {
  @ViewChild('tableMasterSubjectList') table: any;
  @ViewChild('schoolLevelTab') tab: NbTabComponent;

  @Input()
  loading = false;

  @Input()
  resetFormTrigger = 0;

  @Input()
  copy_latest_subject_data = false;

  @Input()
  schools: SchoolModel[] = [];

  @Input()
  schoolLevels: SchoolLevelModel[] = [];

  @Output()
  onNext = new EventEmitter();

  @Output()
  onPrev = new EventEmitter();

  isLoading = 0;
  activeTab = null;

  subjectForm: FormGroup;
  addedSubjects = [];
  addedSubjectsInvalid = true;

  selectedValue = 'CORE';

  error = null;

  pageParam = new PageParam({
    sorts: [{prop: 'subject_name', dir: SortDirection.asc}],
  });

  sortType = SortType;
  rows: MasterSubjectModel[];
  cache = {};

  search: FormControl = new FormControl(null);
  searchSubscription: Subscription;

  isSuperAdmin = false;

  constructor(
    private academicService: AcademicService,
    private authService: AuthService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
  ) { }

  ngOnInit(): void {
    this.initForm();
    this.onSearch();
    this.checkUserRole();
  }

  ngOnDestroy() {
    this.searchSubscription.unsubscribe();
  }

  onSearch() {
    if (this.search.valueChanges) {
      this.searchSubscription = this.search.valueChanges
        .debounceTime(1000)
        .subscribe(res => {
          this.setPage(null, true);
        });
    }
  }

  checkUserRole(): void {
    this
      .authService
      .userIsSuperAdmin
      .then(granted => this.isSuperAdmin = granted);
  }

  getFilteredMasterSubjects(): Observable<PagedData<MasterSubjectModel>> {
    if (this.pageParam.size === 0) {
      this.pageParam.size = 10;
    } else {
      this.pageParam.size = this.pageParam.offset + this.pageParam.size;
    }
    return this.academicService.getFilteredMasterSubjects({
      ...PageParam.encode(this.pageParam),
      search: this.search.value,
    })
      .pipe(
        map(i => {
          if (i.status) {
            return {
              data: i.data,
              page: {
                offset: i.meta.page.offset,
                size: i.meta.page.size,
                page_number: i.meta.page.page_number,
                total_elements: i.meta.page.total_elements,
              },
            };
          } else {
            this.error = i.message;
            this.toastr.danger(i.message, code.error.error);
          }
        }),
      );
  }

  initForm() {
    this.subjectForm = new FormGroup({
      'added_subjects': new FormArray([]),
    });
  }

  getSubjectForm(): FormArray {
    return this.subjectForm.controls['added_subjects'] as FormArray;
  }

  onClickNext() {
    this.onNext.emit(this.subjectForm.value);
  }

  onClickPrev() {
    this.onPrev.emit(null);
  }

  resetSubjects() {
    this.addedSubjectsInvalid = true;
    this.getSubjectForm().clear();
    for (let i = 0; i < this.schoolLevels.length; i++) {
      this.getSubjectForm().push(new FormGroup({
        school_level_id: new FormControl(this.schoolLevels[i].school_level_id, Validators.required),
        school_level_name: new FormControl(this.schoolLevels[i].school_level_name, Validators.required),
        subjects: new FormArray([], Validators.required),
      }));
    }
    this.activeTab = this.getSubjectForm().length === 0 ? null : 0;
  }

  ngOnChanges(changes): void {
    if (changes.resetFormTrigger) {
      this.initForm();
      return;
    }

    if (changes.schoolLevels || changes.schools) {
      this.initForm();
    }

    if (!this.subjectForm) {
      this.initForm();
    }

    if (this.table) {
      if (this.getSubjectForm().length === 0) {
        this.resetSubjects();
      }
      // console.log(1, this.getSubjectForm().value, changes);
      this.setPage(null, true);
    }
  }

  setPage(pageInfo: PageInfo = null, reset: boolean = false) {
    if (!this.table) {
      this.table.pageSize = 10;
    }
    if (reset) {
      // reset Page
      pageInfo = this.pageParam.resetPage(this.table.pageSize);
      this.rows = [];
      this.cache = {};
    }

    // current page number is determined by last call to setPage
    this.pageParam.fromPageInfo(pageInfo);

    // don't load same data twice
    if (this.cache[this.pageParam.page_number]) {
      return;
    }
    this.cache[this.pageParam.page_number] = true;


    // counter of pages loading
    this.isLoading++;
    this.ref.detectChanges();

    this
      .getFilteredMasterSubjects()
      .subscribe(pagedData => {

        if (!pagedData) {
          this.isLoading--;
          this.ref.detectChanges();
          return;
        }

        // update total count
        this.pageParam.total_elements = pagedData.page.total_elements;

        // create array to store data if missing
        if (!this.rows || this.rows.length === 0) {
          // length should be total count
          this.rows = new Array<MasterSubjectModel>(pagedData.page.total_elements || 0);
        }

        // calc starting index
        const start = pagedData.page.offset - pagedData.page.size;

        // add new items in correct position
        const rows = [...this.rows];
        // Insert new rows into correct position
        rows.splice(start, pagedData.page.size, ...pagedData.data);
        // Set rows to our new rows for display
        this.rows = rows;

        this.isLoading--;

        // detect changes
        this.ref.detectChanges();
      }, error => {

        this.isLoading--;
      });
  }

  getSubjectChildForm(index: number): FormArray {
    return this.getSubjectForm().at(index).get('subjects') as FormArray;
  }

  onClickAddMasterSubject(subjectMasterId) {

    if (
      this.getSubjectForm().at(this.activeTab).value.subjects.find(i => i.subject_master_id === subjectMasterId)
    ) {
      this.toastr.warning('Cannot add duplicate master subject to school level ' +
        this.getSubjectForm().at(this.activeTab).get('school_level_name').value + '!', 'Academic Data');
      return;
    }

    const updatedAddedSubjects = [];

    if (this.getSubjectChildForm(this.activeTab).length > 0) {

      for (let i = 0; i < this.getSubjectChildForm(this.activeTab).length; i++) {
        updatedAddedSubjects.push(this.getSubjectChildForm(this.activeTab).at(i));
      }

    }

    this
      .getSubjectChildForm(this.activeTab)
      .push(
        this
          .newSubject(
            this
              .rows
              .find(i => i.subject_master_id === subjectMasterId),
          ),
      );

    // updatedAddedSubjects.push(this.newSubject(this.rows.find(masterSubject => masterSubject.subject_master_id === subjectMasterId)));
    //
    // this.getSubjectForm().at(this.activeTab).get('subjects').push(...updatedAddedSubjects);
    //
    // this.getSubjectChildForm(this.activeTab).push(updatedAddedSubjects);


    this.toastr.success('Insert Master Subject', 'Success');
    this.ref.detectChanges();
  }

  newSubject(masterSubject: MasterSubjectModel): FormGroup {
    return new FormGroup({
      subject_master_id: new FormControl(masterSubject.subject_master_id),
      subject_code_label: new FormControl({value: masterSubject.subject_code, disabled: true}, Validators.required),
      subject_code: new FormControl(masterSubject.subject_code, Validators.required),
      subject_name_label: new FormControl({value: masterSubject.subject_name, disabled: true}, Validators.required),
      subject_name: new FormControl(masterSubject.subject_name, Validators.required),
      subject_description_label: new FormControl({value: masterSubject.subject_description, disabled: true}),
      subject_description: new FormControl(masterSubject.subject_description),
      subject_category: new FormControl('CORE', Validators.required),
      subject_min_score: new FormControl(75, Validators.required),
      subject_order_mid: new FormControl(null),
      subject_order_sem: new FormControl(null),
      subject_report_card_mid: new FormControl(masterSubject.subject_name, Validators.required),
      subject_report_card_sem: new FormControl(masterSubject.subject_name, Validators.required),
      notes: new FormControl(null),
      weight: new FormControl(null),
    });
  }

  onDeleteAddedSubject(subjectMasterId) {

    const subjects = this.getSubjectChildForm(this.activeTab).value;
    const index = subjects.findIndex(i => i.subject_master_id === subjectMasterId);
    if (index !== -1) {
      this.getSubjectChildForm(this.activeTab).removeAt(index);
    }

    this.ref.detectChanges();
  }

  onChangeAddedSubject() {
    let valid = true;
    for (let i  = 0; i < this.addedSubjects.length; i++) {
      for (let j = 0; j < this.addedSubjects[i].subjects.length; j++) {
        if (
          !this.addedSubjects[i].subjects[j].subject_code ||
          !this.addedSubjects[i].subjects[j].subject_name ||
          !this.addedSubjects[i].subjects[j].subject_category ||
          !this.addedSubjects[i].subjects[j].subject_min_score ||
          !this.addedSubjects[i].subjects[j].subject_report_card_mid ||
          !this.addedSubjects[i].subjects[j].subject_report_card_sem
        ) {
          valid = false;
          break;
        }
      }
    }
    this.addedSubjectsInvalid = !valid;
  }

  setPageSort($event) {
    if (!$event) {
      return;
    }
    // set sorting
    this.pageParam.sorts = $event.sorts;
    // get data & reset page
    this.setPage(null, true);
  }

  toggleExpandRow(row) {
    this.table.rowDetail.toggleExpandRow(row);
  }

  onDetailToggle(event) {
  }

  onChangeTab(event) {
    this.activeTab = event ? event.tabId : null;
  }
}
