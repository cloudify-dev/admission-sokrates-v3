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
import {FinanceService} from '../../../../@core/api/finance.service';


@Component({
  selector: 'skr-finance-status',
  templateUrl: './finance-status.component.html',
  styleUrls: ['./finance-status.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FinanceStatusComponent implements OnInit, OnChanges {

  @Input()
  placeholder = 'Select Finance Status';

  @Input()
  isDisabled = false;

  @Input()
  school_fee_status = null;

  @Output()
  statusChanged = new EventEmitter();

  loading = false;

  item = null;
  items = null;
  constructor(
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private financeService: FinanceService,
  ) { }

  ngOnInit(): void {
    this.getStatus();
  }
  ngOnChanges(changes: SimpleChanges): void {
    this.item = null;
    this.items = null;

    if (changes.school_fee_status || changes.isDisabled) {
      this.getStatus();
    }
  }

  getStatus(): void {
    this.loading = true;
    this.financeService.statusList()
      .subscribe(res => {
        if (res.status) {
          this.items = res.data;
          if (this.school_fee_status) {
            this.item = this.items.find(i => +i.school_fee_status === +this.school_fee_status);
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

  onChangeStatus(item): void {
    this.statusChanged.emit(item);
  }

}
