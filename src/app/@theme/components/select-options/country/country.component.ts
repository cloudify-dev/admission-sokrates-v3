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
import {AdmissionService} from '../../../../@core/api/admission.service';
import {code} from '../../../../@core/data/code';
import {ConfigService} from '../../../../@core/utils/config.service';

@Component({
  selector: 'skr-select-country',
  templateUrl: './country.component.html',
  styleUrls: ['./country.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CountryComponent implements OnInit, OnChanges {
  @ViewChild('selectCountry') selectCountry: NbSelectComponent;

  localStorageName = 'client.select_country';
  loading = false;

  @Input()
  all = false;

  @Input()
  placeholder = 'Select Country';

  @Input()
  shape = 'Rectangle';

  @Input()
  size = 'medium';

  @Input()
  multiple = false;

  @Input()
  usingLocalStorage = true;

  @Input()
  isDisabled = false;

  @Input()
  country_id = null;

  @Output()
  countryChanged = new EventEmitter();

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
    this.getCountry();
  }

  onChangeSelected() {
    if (!this.selectedItem) {
      this.selectedItem = null;
      this.countryChanged.emit(null);
      return;
    }

    this.countryChanged.emit(this.selectedItem);
    this.onSaveLocalStorage();
  }

  getCountry() {
    this.selectedItem = null;
    this.items = [];

    if (this.isDisabled) {
      return;
    }
    this.loading = true;

    if (this.subscriber) {
      this.subscriber.unsubscribe();
    }

    this.subscriber = this.generalService.getCountries()
      .subscribe(res => {
        if (res.status) {
          this.items = res.data.slice();

          if (this.country_id) {
            this.selectedItem = this.items.find(t => +t.country_id === +this.country_id);
            this.countryChanged.emit(this.selectedItem);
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
      .find(country => +country.country_id === +val_json.country_id);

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
      country_id: this.selectedItem.country_id,
    }));
  }

  ngOnChanges(changes): void {
    this.selectedItem = null;
    if (changes.country_id && this.country_id) {
      if (this.items.length > 0) {
        this.selectedItem = this.items.find(i => +i.country_id === +this.country_id);
        this.countryChanged.emit(this.selectedItem);
      } else {
        this.getCountry();
      }
      return;
    }
    this.countryChanged.emit(null);
  }

}
