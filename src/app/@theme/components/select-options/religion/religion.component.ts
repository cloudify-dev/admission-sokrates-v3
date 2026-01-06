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
import { ReligionCacheService } from '../../../../@core/api/religion-cache.service';
import { timer } from 'rxjs';

@Component({
  selector: 'skr-select-religion',
  templateUrl: './religion.component.html',
  styleUrls: ['./religion.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReligionComponent implements OnInit, OnChanges {
  @ViewChild('selectReligion') selectReligion: NbSelectComponent;

  localStorageName = 'client.select_religion';
  loading = false;

  @Input()
  all = false;

  @Input()
  placeholder = 'Select Religion';

  @Input()
  shape = 'Rectangle';

  @Input()
  size = 'medium';

  @Input()
  multiple = false;

  @Input()
  isDisabled = false;

  @Input()
  religion_id = null;

  @Input()
  usingLocalStorage = true;

  @Input()
  setTimer = 0;

  @Output()
  religionChanged = new EventEmitter();

  selectedItem = null;
  items = [];
  subscriber: any;
  text = false;

  constructor(
    private generalService: AdmissionService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private config: ConfigService,
    private religionCache: ReligionCacheService,
  ) {
  }

  ngOnInit(): void {
    this.setTimer = +this.setTimer * 1000;

    timer(+this.setTimer).subscribe(() => {
      this.getReligion();
    });
  }

  onChangeSelected() {
    if (!this.selectedItem) {
      this.selectedItem = null;
      this.religionChanged.emit(null);
      return;
    }

    this.religionChanged.emit(this.selectedItem);
    this.onSaveLocalStorage();
  }

  getReligion() {
    this.selectedItem = null;
    this.items = [];

    if (this.isDisabled) {
      return;
    }

    this.loading = true;

    if (this.subscriber) {
      this.subscriber.unsubscribe();
    }

    // OPTIMIZED: Gunakan cache service untuk menghindari multiple API calls
    this.subscriber = this.religionCache.getReligions()
      .subscribe(res => {
        if (res.status) {
          this.items = res.data.slice();

          if (this.religion_id) {
            this.selectedItem = this.items.find(t => +t.religion_id === +this.religion_id);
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

    this.selectedItem = this.items.find(religion => +religion.religion_id === +val_json.religion_id);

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
      religion_id: this.selectedItem.religion_id,
    }));
  }

  ngOnChanges(changes: any): void {
    if (changes.religion_id) {
      if (this.items.length > 0 && this.religion_id !== null) {
        this.selectedItem = this.items.find(i => +i.religion_id === +this.religion_id);
        this.onChangeSelected();
      } else {
        this.onCheckLocalStorage();
      }
    }
  }

}
