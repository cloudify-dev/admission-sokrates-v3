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

@Component({
  selector: 'skr-select-regency',
  templateUrl: './select-regency.component.html',
  styleUrls: ['./select-regency.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectRegencyComponent implements OnInit, OnChanges {
  @ViewChild('selectRegency') selectRegency: NbSelectComponent;

  localStorageName = 'client.select_regency';
  loading = false;

  @Input()
  all = false;

  @Input()
  placeholder = 'Select Regency';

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
  regency_id = null;

  @Input()
  province_id = null;

  @Output()
  regencyChanged = new EventEmitter();

  selectedItem = null;
  items = [];
  subscriber: any;
  text = false;

  constructor(
    private generalService: GeneralService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private config: ConfigService,
  ) {}

  ngOnInit(): void {
    this.getRegency();
  }

  onChangeSelected() {
    if (!this.selectedItem) {
      this.selectedItem = null;
      this.regencyChanged.emit(null);
      return;
    }

    this.regencyChanged.emit(this.selectedItem);
    this.onSaveLocalStorage();
  }

  getRegency() {
    if (this.subscriber) {
      this.subscriber.unsubscribe();
    }

    this.selectedItem = null;
    this.items = [];

    if (this.isDisabled) {
      return;
    }

    this.loading = true;

    this.subscriber = this.generalService.getRegencies(this.province_id).subscribe(
      (res) => {
        if (res.status) {
          this.items = res.data.slice();
          console.log('items', this.items);
          if (this.regency_id) {
            this.selectedItem = this.items.find((t) => +t.regency_id === +this.regency_id);
            this.regencyChanged.emit(this.selectedItem);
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

    this.selectedItem = this.items.find((regency) => +regency.regency_id === +val_json.regency_id);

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

    this.config.setConfig(
      this.localStorageName,
      JSON.stringify({
        regency_id: this.selectedItem.regency_id,
      }),
    );
  }

  ngOnChanges(changes): void {
    this.selectedItem = null;
    console.log('changes', changes);
    if (changes.province_id) {
      this.getRegency();
      this.selectedItem = this.items.find((i) => +i.regency_id === +this.regency_id);
      this.regencyChanged.emit(this.selectedItem);
      return;
    }
    this.regencyChanged.emit(null);
  }
}
