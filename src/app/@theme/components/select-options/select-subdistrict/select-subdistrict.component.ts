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
  selector: 'skr-select-subdistrict',
  templateUrl: './select-subdistrict.component.html',
  styleUrls: ['./select-subdistrict.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectSubdistrictComponent implements OnInit, OnChanges {
  @ViewChild('selectSubdistrict') selectSubdistrict: NbSelectComponent;

  loading = false;

  @Input()
  localStorageName = 'client.select_subdistrict';

  @Input()
  all = false;

  @Input()
  placeholder = 'Select Subdistrict';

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
  subdistrict_id = null;

  @Input()
  regency_id = null;

  @Input()
  setTimer = 0;

  @Output()
  subdistrictChanged = new EventEmitter();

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
      this.getSubdistrict();
    });
    
    this.getSubdistrict();
  }

  onChangeSelected() {
    if (!this.selectedItem) {
      this.selectedItem = null;
      this.subdistrictChanged.emit(null);
      return;
    }

    this.subdistrictChanged.emit(this.selectedItem);
    this.onSaveLocalStorage();
  }

  getSubdistrict() {
    this.selectedItem = null;
    this.items = [];

    if (this.isDisabled) {
      return;
    }

    this.loading = true;

    if (this.subscriber) {
      this.subscriber.unsubscribe();
    }

    this.subscriber = this.generalService.getSubdistricts(this.regency_id).subscribe(
      (res) => {
        if (res.status) {
          this.items = res.data.slice();
          if (this.subdistrict_id) {
            this.selectedItem = this.items.find((t) => +t.subdistrict_id === +this.subdistrict_id);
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

    this.selectedItem = this.items.find((subdistrict) => +subdistrict.subdistrict_id === +val_json.subdistrict_id);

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
        subdistrict_id: this.selectedItem.subdistrict_id,
      }),
    );
  }

  ngOnChanges(changes: any): void {
    this.selectedItem = null;
    if (changes.regency_id) {
      this.getSubdistrict();
    } else if (changes.subdistrict_id && this.subdistrict_id !== null) {
      this.selectedItem = this.items.find((i) => +i.subdistrict_id === +this.subdistrict_id);
      this.onChangeSelected();
    } else {
      this.onCheckLocalStorage();
    }
  }
}
