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
import { timer } from 'rxjs';

@Component({
  selector: 'skr-select-village',
  templateUrl: './select-village.component.html',
  styleUrls: ['./select-village.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectVillageComponent implements OnInit, OnChanges {
  @ViewChild('selectVillage') selectVillage: NbSelectComponent;

  loading = false;

  @Input()
  localStorageName = 'client.select_village';

  @Input()
  all = false;

  @Input()
  placeholder = 'Select Village';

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
  village_id = null;

  @Input()
  subdistrict_id = null;

  @Input()
  setTimer = 0;

  @Output()
  villageChanged = new EventEmitter();

  selectedItem = null;
  items = [];
  subscriber: any;
  text = false;

  constructor(
    private generalService: GeneralService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private config: ConfigService,
  ) { }

  ngOnInit(): void {
    this.setTimer = +this.setTimer * 1000;

    timer(+this.setTimer).subscribe(() => {
      this.getVillage();
    });
    
    this.getVillage();
  }

  onChangeSelected() {
    if (!this.selectedItem) {
      this.selectedItem = null;
      this.villageChanged.emit(null);
      return;
    }

    this.villageChanged.emit(this.selectedItem);
    this.onSaveLocalStorage();
  }

  getVillage() {
    if (this.subscriber) {
      this.subscriber.unsubscribe();
    }

    this.selectedItem = null;
    this.items = [];

    if (this.isDisabled) {
      return;
    }

    this.loading = true;

    this.subscriber = this.generalService.getVillages(this.subdistrict_id).subscribe(
      (res) => {
        if (res.status) {
          this.items = res.data.slice();
          if (this.village_id) {
            this.selectedItem = this.items.find((t) => +t.village_id === +this.village_id);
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

    this.selectedItem = this.items.find((village) => +village.village_id === +val_json.village_id);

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
        village_id: this.selectedItem.village_id,
      }),
    );
  }

  ngOnChanges(changes): void {
    this.selectedItem = null;
    if (changes.subdistrict_id) {
      this.getVillage();
    } else if (changes.village_id && this.village_id !== null) {
      this.selectedItem = this.items.find((i) => +i.village_id === +this.village_id);
      this.onChangeSelected();
    } else {
      this.onCheckLocalStorage();
    }
  }
}
