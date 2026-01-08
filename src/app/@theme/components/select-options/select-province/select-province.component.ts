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
import { NbSelectComponent, NbToastrService } from '@nebular/theme';
import { code } from '../../../../@core/data/code';
import { ConfigService } from '../../../../@core/utils/config.service';
import { GeneralService } from '../../../../@core/api/general.service';
import { ProvinceCacheService } from '../../../../@core/api/province-cache.service';
import { timer } from 'rxjs';

@Component({
  selector: 'skr-select-province',
  templateUrl: './select-province.component.html',
  styleUrls: ['./select-province.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectProvinceComponent implements OnInit, OnChanges {
  @ViewChild('selectProvince') selectProvince: NbSelectComponent;

  loading = false;

  @Input()
  localStorageName = 'client.select_province';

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

  @Input()
  setTimer = 0;

  @Output()
  provinceChanged = new EventEmitter();

  selectedItem = null;
  items = [];
  subscriber: any;
  text = false;

  constructor(
    private generalService: GeneralService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private config: ConfigService,
    private provinceCache: ProvinceCacheService,
  ) {}

  ngOnInit(): void {
    this.setTimer = +this.setTimer * 1000;

    timer(+this.setTimer).subscribe(() => {
      this.getProvince();
    });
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

    // OPTIMIZED: Use cache service
    this.subscriber = this.provinceCache.getProvinces().subscribe(
      (res) => {
        if (res.status) {
          this.items = res.data.slice();
          if (this.province_id) {
            this.selectedItem = this.items.find((t) => +t.province_id === +this.province_id);
            this.onChangeSelected();
            this.ref.detectChanges();
          } else {
            this.onCheckLocalStorage();
          }
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.toastr.danger(code.error.internal_server_error);
        this.loading = false;
        this.ref.detectChanges();
      },
    );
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

    this.selectedItem = this.items.find((province) => +province.province_id === +val_json.province_id);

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

    this.config.setConfig(
      this.localStorageName,
      JSON.stringify({
        province_id: this.selectedItem.province_id,
      }),
    );
  }

  ngOnChanges(changes: any): void {
    if (changes.province_id) {
      if (this.items.length > 0 && this.province_id !== null) {
        this.selectedItem = this.items.find((i) => +i.province_id === +this.province_id);
        this.onChangeSelected();
      } else {
        this.onCheckLocalStorage();
      }
    }
  }
}
