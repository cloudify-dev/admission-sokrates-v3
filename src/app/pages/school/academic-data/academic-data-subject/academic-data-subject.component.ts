import {
  AfterViewInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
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
import { EventEmitter } from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {PagedData, PageInfo, PageParam} from '../../../../@core/data/page';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import 'rxjs/add/operator/debounceTime';
import {SchoolModel} from '../../../../@core/data/school';
import {SchoolLevelModel} from '../../../../@core/data/school-level';
import {MasterSubjectModel} from '../../../../@core/data/master-subjects';

@Component({
  selector: 'skr-academic-data-subject',
  templateUrl: './academic-data-subject.component.html',
  styleUrls: ['./academic-data-subject.component.scss'],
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

  error = null;

  pageParam = new PageParam({
    sorts: [{prop: 'subject_name', dir: SortDirection.asc}],
  });

  sortType = SortType;
  rows: MasterSubjectModel[];
  cache = {};

  search: FormControl = new FormControl(null);
  searchSubscription: Subscription;

  constructor(
    private academicService: AcademicService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
  ) { }

  ngOnInit(): void {
    this.initForm();
    if (this.search.valueChanges) {
    this.searchSubscription = this.search.valueChanges
      .debounceTime(1000)
      .subscribe(res => {
        this.setPage(null, true);
      });
    }
    this.setPage(null, true);
  }

  ngOnDestroy() {
    this.searchSubscription.unsubscribe();
  }

  onSearch() {

  }

  getFilteredMasterSubjects(): Observable<PagedData<MasterSubjectModel>> {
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
      'added_subjects': new FormControl([]),
    });
  }

  onClickNext() {
    this.subjectForm.controls['added_subjects'].setValue(this.addedSubjects);

    this.onNext.emit(this.subjectForm.value);
  }

  onClickPrev() {
    this.onPrev.emit(null);
  }

  resetSubjects() {
    this.addedSubjectsInvalid = true;
    this.addedSubjects = [];

    for (let i = 0; i < this.schoolLevels.length; i++) {
      this.addedSubjects.push({
        school_level_id: this.schoolLevels[i].school_level_id,
        school_level_name: this.schoolLevels[i].school_level_name,
        subjects: [],
      });
    }

    this.activeTab = this.addedSubjects.length === 0 ? null : 0;
  }

  ngOnChanges(changes): void {

    if (changes.resetFormTrigger) {
      this.initForm();
      return;
    }

    if (!this.subjectForm) {
      this.initForm();
    }

    if (this.table) {
      this.resetSubjects();
      this.setPage(null, true);
    }

    if (this.copy_latest_subject_data) {

    } else {

    }
  }

  setPage(pageInfo: PageInfo = null, reset: boolean = false) {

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

  onClickAddMasterSubject(subjectMasterId) {
    if (this.addedSubjects[this.activeTab].subjects
      .find(addedSubject => addedSubject.subject_master_id === subjectMasterId)) {
      this.toastr.warning('Cannot add duplicate master subject to school level ' +
        this.addedSubjects[this.activeTab].school_level_name + '!', 'Academic Data');
      return;
    }

    const updatedAddedSubjects = [];
    for (let i = 0; i < this.addedSubjects[this.activeTab].subjects.length; i++) {
      updatedAddedSubjects.push(this.addedSubjects[this.activeTab].subjects[i]);
    }

    updatedAddedSubjects.push(this.newSubject(this.rows.find(masterSubject => masterSubject.subject_master_id === subjectMasterId)));

    this.addedSubjects[this.activeTab].subjects = updatedAddedSubjects;
    this.toastr.success('Insert Master Subject', 'Success');
    this.ref.detectChanges();
  }

  newSubject(masterSubject: MasterSubjectModel) {
    return {
      subject_master_id: masterSubject.subject_master_id,
      subject_code: masterSubject.subject_code,
      subject_name: masterSubject.subject_name,
      subject_description: masterSubject.subject_description,
      subject_category: null,
      subject_min_score: null,
      subject_order_mid: null,
      subject_order_sem: null,
      subject_report_card_mid: null,
      subject_report_card_sem: null,
      notes: null,
      weight: null,
    };
  }

  onDeleteAddedSubject(subjectMasterId) {
    const updatedAddedSubjects = [];
    for (let i = 0; i < this.addedSubjects[this.activeTab].subjects.length; i++) {
      if (this.addedSubjects[this.activeTab].subjects[i].subject_master_id === subjectMasterId) {
        continue;
      }

      updatedAddedSubjects.push(this.addedSubjects[this.activeTab].subjects[i]);
    }

    this.addedSubjects[this.activeTab].subjects = updatedAddedSubjects;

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
          !this.addedSubjects[i].subjects[j].subject_min_score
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
