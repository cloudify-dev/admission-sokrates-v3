import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import {NbSelectComponent, NbToastrService} from '@nebular/theme';
import {GeneralService} from '../../../../@core/api/general.service';
import {code} from '../../../../@core/data/code';
import {ConfigService} from '../../../../@core/utils/config.service';

@Component({
  selector: 'skr-select-blood-type',
  templateUrl: './blood-types.component.html',
  styleUrls: ['./blood-types.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BloodTypesComponent implements OnInit, OnChanges {
  @ViewChild('selectBloodTypes') selectBloodTypes: NbSelectComponent;

  localStorageName = 'client.select_blood_types';
  loading = false;

  @Input()
  all = false;

  @Input()
  placeholder = 'Select Blood Type';

  @Input()
  shape = 'Rectangle';

  @Input()
  size = 'medium';

  @Input()
  multiple = false;

  @Input()
  isDisabled = false;

  @Input()
  blood_type_name = null;

  @Input()
  usingLocalStorage = true;

  @Output()
  bloodTypesChanged = new EventEmitter();

  selectedItem = null;
  items = [];
  subscriber: any;
  text = false;

  constructor(
    private generalService: GeneralService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private config: ConfigService,
  ) {
  }

  ngOnInit(): void {
    this.getBloodTypes();
  }

  onChangeSelected() {
    if (!this.selectedItem) {
      this.selectedItem = null;
      this.bloodTypesChanged.emit(null);
      return;
    }

    this.bloodTypesChanged.emit(this.selectedItem);
    this.onSaveLocalStorage();
  }

  getBloodTypes() {
    this.selectedItem = null;
    this.items = [];

    if (this.isDisabled) {
      return;
    }
    this.loading = true;

    if (this.subscriber) {
      this.subscriber.unsubscribe();
    }

    this.subscriber = this.generalService.getBloodTypes()
      .subscribe(res => {
        if (res.status) {
          this.items = res.data.slice();
          if (this.blood_type_name) {
            this.selectedItem = this.items.find(t => t.blood_type_name === this.blood_type_name);
            this.bloodTypesChanged.emit(this.selectedItem);
            this.ref.detectChanges();
          } else {
            this.onCheckLocalStorage();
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
    if (!this.localStorageName || !this.usingLocalStorage) {
      return;
    }

    const val = this.config.getConfig(this.localStorageName);

    if (!val) {
      return;
    }

    const val_json = JSON.parse(val);

    this.selectedItem = this.items
      .find(blood => blood.blood_type_name === val_json.blood_type_name);

    if (!this.selectedItem) {
      this.loading = false;
      this.ref.detectChanges();
    }

    this.onChangeSelected();
    this.loading = false;
    this.ref.detectChanges();
  }

  onSaveLocalStorage() {
    if (!this.selectedItem || !this.usingLocalStorage) {
      return;
    }

    this.config.setConfig(this.localStorageName, JSON.stringify({
      blood_type_name: this.selectedItem.blood_type_name,
    }));
  }

  ngOnChanges(changes): void {
    if (changes.blood_type_name && this.blood_type_name) {
      if (this.items.length > 0) {
        this.selectedItem = this.items.find(i => i.blood_type_name === this.blood_type_name);
        this.bloodTypesChanged.emit(this.selectedItem);
      } else {
        this.getBloodTypes();
      }
      return;
    }
    this.bloodTypesChanged.emit(null);
  }

}

