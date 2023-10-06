import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Input,
  Output,
  EventEmitter,
  SimpleChanges,
  OnChanges,
} from '@angular/core';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../../../@core/data/code';
import {SettingService} from '../../../../@core/api/setting.service';


@Component({
  selector: 'skr-select-period-setup',
  templateUrl: './period-setup.component.html',
  styleUrls: ['./period-setup.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PeriodSetupComponent implements OnInit, OnChanges {

  @Input()
  placeholder = 'Select Period Setup';

  @Input()
  isDisabled = false;

  @Input()
  period = null;

  @Output()
  periodChanged = new EventEmitter();

  loading = false;

  item = null;
  items = null;
  constructor(
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private settingService: SettingService,
  ) { }

  ngOnInit(): void {
    this.getPeriod();
  }
  ngOnChanges(changes: SimpleChanges): void {
    this.item = null;
    this.items = null;

    if (changes.period || changes.isDisabled) {
      this.getPeriod();
    }
  }

  getPeriod(): void {
    this.loading = true;
    this.settingService.periodList()
      .subscribe(res => {
        if (res.status) {
          this.items = res.data;
          if (this.period) {
            this.item = this.items.find(i => +i.module_name === +this.period);
          }
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading = false;
        this.ref.detectChanges();
      }, err => {
        this.loading = false;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
      });
  }

  onChangePeriod(item): void {
    this.periodChanged.emit(item);
  }


}
