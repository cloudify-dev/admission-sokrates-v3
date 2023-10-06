import { ChangeDetectorRef, Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { NbToastrService } from '@nebular/theme';
import { ScoringService } from '../../../../@core/api/scoring.service';
import { code } from '../../../../@core/data/code';
import { LocalStorageService } from '../../../../@core/utils/local-storage.service';

@Component({
  selector: 'skr-merit-demerit-get-sub-category',
  templateUrl: './merit-demerit-get-sub-category.component.html',
  styleUrls: ['./merit-demerit-get-sub-category.component.scss']
})
export class MeritDemeritGetSubCategoryComponent implements OnInit {

  localStorageName = 'client.select_sub_category';
  loading = false;

  @Input()
  shape = 'Rectangle';

  @Input()
  size = 'medium';

  @Input()
  placeholder = 'Select Sub Category';

  @Input()
  isDisabled = false;

  @Input()
  academicYear = null;

  @Input()
  schoolLocationId = null;

  @Input()
  categoryType = null;

  @Input()
  meritDemeritCategoryId = null;

  @Output()
  subCategoryChanged = new EventEmitter();

  @Output()
  open = new EventEmitter<any>();

  selectedItem = null;
  container = null;
  items = [];
  subscriber: any;
  text = false;

  constructor(
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private localStorageService: LocalStorageService,
    private scoringService: ScoringService,
  ) { }

  ngOnInit(): void {
    this.getSubCategory();
  }

  onChangeSelected(item) {
    if (!this.selectedItem) {
      this.selectedItem = null;
      this.subCategoryChanged.emit(null);
      return;
    }

    this.subCategoryChanged.emit(item);
    this.onSaveLocalStorage(item);
  }

  getSubCategory() {

    if (this.isDisabled) {
      return;
    }

    this.loading = true;

    if (this.subscriber) {
      this.subscriber.unsubscribe();
    }
    this.subscriber = this.scoringService.meritDemeritCategorySelectOptions(
      {
        academic_year: this.academicYear,
        school_location_id: this.schoolLocationId,
        category_type: this.categoryType,
        merit_demerit_category_id: this.meritDemeritCategoryId,
      }
    )
      .subscribe(response => {
        if (response.status) {
          this.items = response.data;
          this.onCheckLocalStorage();
        } else {
          this.toastr.danger(response.message, code.error.error);
        }
        this.loading = false;
      }, error => {
        this.loading = false;
        this.toastr.danger(error);
      });
  }

  onCheckLocalStorage() {
    this.localStorageService.getItem(this.localStorageName)
      .subscribe(response => {
        if (!response) {
          return;
        }
        this.container = response;
        this.selectedItem = response;
      }, error => {
        this.toastr.danger(error);
      });
  }

  onSaveLocalStorage(item) {
    if (!this.selectedItem) {
      return;
    }
    if (!this.meritDemeritCategoryId) {
      return;
    }
    this.localStorageService.setItem(this.localStorageName,
      {
        merit_demerit_category_id: item.merit_demerit_category_id,
        academic_year: item.academic_year,
        school_location_id: item.school_location_id,
        school_short_name: item.school_short_name,
        category_type: item.category_type,
        category_name: item.category_name,
        sub_category_name: item.sub_category_name,
        sub_category_id: item.sub_category_id,
        score: item.score,
        pk: item.pk,
        sk: item.sk,
      }).subscribe(response => {}, error => {
      this.toastr.danger(error);
    });
  }

  onOpen() {
    if (this.selectedItem) {
      const keys = Object.keys(this.selectedItem);
      this.open.emit(keys);
    }
  }

  ngOnChanges(changes): void {
    this.selectedItem = null;
    this.items = [];

    if (changes.academicYear
        || changes.schoolLocationId
        || changes.categoryType
        || changes.meritDemeritCategoryId) {
      this.getSubCategory();
    }
  }

}
