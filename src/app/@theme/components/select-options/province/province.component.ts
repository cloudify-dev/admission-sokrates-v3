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
import {AdmissionService} from '../../../../@core/api/admission.service';
import {code} from '../../../../@core/data/code';
import {ConfigService} from '../../../../@core/utils/config.service';

@Component({
  selector: 'skr-select-province',
  templateUrl: './province.component.html',
  styleUrls: ['./province.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProvinceComponent implements OnInit, OnChanges {
  @ViewChild('selectProvince') selectProvince: NbSelectComponent;

  localStorageName = 'client.select_province';
  loading = false;

  @Input()
  all = false;

  @Input()
  placeholder = 'Select Province';

  @Input()
  shape = 'Rectangle';

  @Input()
  size = 'medium';

  @Input()
  multiple = false;

  @Input()
  isDisabled = false;

  @Input()
  usingLocalStorage = true;

  @Input()
  province_id = null;

  @Output()
  provinceChanged = new EventEmitter();

  selectedItem = null;
  items = [];
  subscriber: any;
  text = false;

  constructor(
    private generalService: AdmissionService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private config: ConfigService,
  ) {
  }

  ngOnInit(): void {
    this.getProvince();
  }

  onChangeSelected() {
    if (!this.selectedItem) {
      this.selectedItem = null;
      this.provinceChanged.emit(null);
      return;
    }

    this.provinceChanged.emit(this.selectedItem);
    this.onSaveLocalStorage();
  }

  getProvince() {
    this.selectedItem = null;
    this.items = [];

    if (this.isDisabled) {
      return;
    }
    this.loading = true;

    if (this.subscriber) {
      this.subscriber.unsubscribe();
    }

    this.subscriber = this.generalService.getProvinces()
      .subscribe(res => {
        if (res.status) {
          this.items = res.data.slice();
          if (this.province_id) {
            this.selectedItem = this.items.find(t => +t.province_id === +this.province_id);
            this.provinceChanged.emit(this.selectedItem);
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
    if (!this.usingLocalStorage) {
      return;
    }

    const val = this.config.getConfig(this.localStorageName);

    if (!val) {
      return;
    }

    const val_json = JSON.parse(val);

    this.selectedItem = this.items
      .find(province => +province.province_id === +val_json.province_id);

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
      province_id: this.selectedItem.province_id,
    }));
  }

  ngOnChanges(changes): void {
    this.selectedItem = null;
    if (changes.province_id && this.province_id) {
      if (this.items.length > 0) {
        this.selectedItem = this.items.find(i => +i.province_id === +this.province_id);
        this.provinceChanged.emit(this.selectedItem);
      } else {
        this.getProvince();
      }
      return;
    }
    this.provinceChanged.emit(null);
  }

}
