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
import { AdmissionService } from '../../../../@core/api/admission.service';
import { code } from '../../../../@core/data/code';
import { ConfigService } from '../../../../@core/utils/config.service';
import { timer } from 'rxjs';

@Component({
  selector: 'skr-select-nationality',
  templateUrl: './nationality.component.html',
  styleUrls: ['./nationality.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NationalityComponent implements OnInit, OnChanges {
  @ViewChild('selectNationality') selectNationality: NbSelectComponent;

  localStorageName = 'client.select_nationality';
  loading = false;

  @Input()
  all = false;

  @Input()
  placeholder = 'Select Nationality';

  @Input()
  shape = 'Rectangle';

  @Input()
  size = 'medium';

  @Input()
  multiple = false;

  @Input()
  isDisabled = false;

  @Input()
  nationality_id = null;

  @Input()
  usingLocalStorage = true;

  @Input()
  setTimer = 0;

  @Output()
  nationalityChanged = new EventEmitter();

  selectedItem = null;
  items = [];
  subscriber: any;
  text = false;

  constructor(
    private generalService: AdmissionService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private config: ConfigService,
  ) {}

  ngOnInit(): void {
    this.setTimer = +this.setTimer * 1000;

    timer(+this.setTimer).subscribe(() => {
      this.getNationality();
    });
  }

  onChangeSelected() {
    if (!this.selectedItem) {
      this.selectedItem = null;
      this.nationalityChanged.emit(null);
      return;
    }

    this.nationalityChanged.emit(this.selectedItem);
    this.onSaveLocalStorage();
  }

  getNationality() {
    this.selectedItem = null;
    this.items = [];

    if (this.isDisabled) {
      return;
    }
    this.loading = true;

    if (this.subscriber) {
      this.subscriber.unsubscribe();
    }

    // OPTIMIZED: Use cache (via AdmissionService with MasterDataCacheService)
    this.subscriber = this.generalService.getNationalities().subscribe(
      (res) => {
        if (res.status) {
          this.items = res.data.slice();

          if (this.nationality_id) {
            this.selectedItem = this.items.find((t) => +t.nationality_id === +this.nationality_id);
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
    if (!this.localStorageName || !this.usingLocalStorage) {
      // Set default to INDONESIAN even if not using localStorage
      this.setDefaultIndonesian();
      return;
    }

    const val = this.config.getConfig(this.localStorageName);

    if (!val) {
      // Set default to INDONESIAN if no saved value
      this.setDefaultIndonesian();
      return;
    }

    const val_json = JSON.parse(val);

    this.selectedItem = this.items.find((nationality) => +nationality.nationality_id === +val_json.nationality_id);

    if (!this.selectedItem) {
      // Set default to INDONESIAN if saved value not found
      this.setDefaultIndonesian();
      this.loading = false;
      this.ref.detectChanges();
      return;
    }

    this.onChangeSelected();
    this.loading = false;
    this.ref.detectChanges();
  }

  private setDefaultIndonesian() {
    // Find INDONESIAN nationality and set as default
    const indonesian = this.items.find(
      (nationality) => nationality.nationality_name && nationality.nationality_name.toUpperCase() === 'INDONESIAN',
    );

    if (indonesian) {
      this.selectedItem = indonesian;
      this.onChangeSelected();
      this.loading = false;
      this.ref.detectChanges();
    }
  }

  onSaveLocalStorage() {
    if (!this.selectedItem) {
      return;
    }

    this.config.setConfig(
      this.localStorageName,
      JSON.stringify({
        nationality_id: this.selectedItem.nationality_id,
      }),
    );
  }

  ngOnChanges(changes: any): void {
    if (changes.nationality_id) {
      if (this.items.length > 0 && this.nationality_id !== null) {
        this.selectedItem = this.items.find((i) => +i.nationality_id === +this.nationality_id);
        this.onChangeSelected();
      } else {
        this.getNationality();
      }

      this.onCheckLocalStorage();
    }
  }
}
