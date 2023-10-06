import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output, ViewChild,
} from '@angular/core';
import {NbSelectComponent, NbToastrService} from '@nebular/theme';
import {code} from '../../../../@core/data/code';
import {ConfigService} from '../../../../@core/utils/config.service';
import {StudentService} from '../../../../@core/api/student.service';

@Component({
  selector: 'skr-select-additional-category',
  templateUrl: './additional-category.component.html',
  styleUrls: ['./additional-category.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdditionalCategoryComponent implements OnInit, OnChanges {

  @ViewChild('selectAdditionalCategory') selectAdditionalCategory: NbSelectComponent;

  localStorageName = 'client.select_additional_category';
  loading = false;

  @Input()
  all = false;

  @Input()
  placeholder = 'Select Additional Category';

  @Input()
  shape = 'Rectangle';

  @Input()
  size = 'medium';

  @Input()
  multiple = false;

  @Input()
  isDisabled = false;

  @Input()
  additional_category_id = null;

  @Input()
  removedAdditionalCategories: Array<any>;

  @Output()
  additionalCategoryChanged = new EventEmitter();

  selectedItem = null;
  items = [];
  subscriber: any;
  text = false;

  constructor(
    private studentService: StudentService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private config: ConfigService,
  ) {
  }

  ngOnInit(): void {
    this.getAdditionalCategory();
  }

  onChangeSelected() {
    if (!this.selectedItem) {
      this.selectedItem = null;
      this.additionalCategoryChanged.emit(null);
      return;
    }

    this.additionalCategoryChanged.emit(this.selectedItem);
    if (this.additional_category_id === null) {
      if (this.removedAdditionalCategories) {
        this.removedAdditionalCategories.forEach(i => {
          this.items = this.items.filter(j => j.additional_category_id !== i.additional_category_id);
        });
      }
      this.selectedItem = {
        'additional_category_id': null,
        'category_description': 'Select Category',
      };
    }

    this.onSaveLocalStorage();
  }

  getAdditionalCategory() {
    this.selectedItem = null;
    this.items = [];

    if (this.isDisabled) {
      return;
    }
    this.loading = true;

    if (this.subscriber) {
      this.subscriber.unsubscribe();
    }

    this.subscriber = this.studentService.getAdditionalCategory()
      .subscribe(res => {
        if (res.status) {
          this.items = res.data.slice();

          if (this.additional_category_id) {
            this.selectedItem = this.items.find(t => +t.additional_category_id === +this.additional_category_id);
            this.additionalCategoryChanged.emit(this.selectedItem);
            this.ref.detectChanges();
          } else {
            this.onCheckLocalStorage();
          }

          if (this.removedAdditionalCategories) {
            this.removedAdditionalCategories.forEach(i => {
              this.items = this.items.filter(j => j.additional_category_id !== i.additional_category_id);
            });
          }

        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading = false;
        this.ref.detectChanges();
      }, err => {
        this.toastr.danger(code.error.internal_server_error);
        this.loading = false;
        this.ref.detectChanges();
      });
  }

  onCheckLocalStorage() {
    const val = this.config.getConfig(this.localStorageName);

    if (!val) {
      return;
    }

    const val_json = JSON.parse(val);

    this.selectedItem = this.items
      .find(additional => +additional.additional_category_id === +val_json.additional_category_id);

    if (!this.selectedItem) {
      this.loading = false;
      this.ref.detectChanges();
    }

    this.onChangeSelected();
    this.loading = false;
    this.ref.detectChanges();
  }

  onSaveLocalStorage() {
    if (!this.selectedItem) {
      return;
    }

    this.config.setConfig(this.localStorageName, JSON.stringify({
      additional_category_id: this.selectedItem.additional_category_id,
    }));
  }

  ngOnChanges(changes): void {
    if (changes.additional_category_id && this.additional_category_id) {
      if (this.items.length > 0) {
        this.selectedItem = this.items.find(i => +i.additional_category_id === +this.additional_category_id);
        this.additionalCategoryChanged.emit(this.selectedItem);
      } else {
        this.getAdditionalCategory();
      }
      return;
    }
    this.additionalCategoryChanged.emit(null);
  }

}
