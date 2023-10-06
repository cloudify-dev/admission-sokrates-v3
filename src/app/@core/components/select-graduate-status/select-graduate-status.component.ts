import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  Input,
  Output,
  EventEmitter,
  ChangeDetectorRef, OnChanges, SimpleChanges,
} from '@angular/core';
import {GraduateService} from '../../api/graduate.service';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../data/code';

@Component({
  selector: 'skr-select-graduate-status',
  templateUrl: './select-graduate-status.component.html',
  styleUrls: ['./select-graduate-status.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectGraduateStatusComponent implements OnInit, OnChanges {

  @Input() isDisabled = false;
  @Input() generateStatus = false;
  @Input() graduateStatusId = null;
  @Output() graduateStatusChanged = new EventEmitter();

  loading = false;
  subscription = null;
  items = [];
  item = null;

  constructor(
    private graduateService: GraduateService,
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
  ) { }

  ngOnInit(): void {
    this.getGraduateStatus();
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.items = [];
    this.item = null;
    if (
      changes.isDisabled
      || changes.graduateStatusId
      || changes.generateStatus
    ) {
      this.getGraduateStatus();
    }
  }

  onChangeSelected(data: any): void {
    this.item = data ? data.graduate_status_id : null;
    this.graduateStatusChanged.emit(this.item);
  }

  getGraduateStatus(): void {

    if (this.isDisabled) {
      return;
    }

    if (this.subscription) {
      this.subscription.unsubscribe();
    }

    this.loading = true;
    this.subscription =
      this
        .graduateService
        .graduateStatusList()
        .subscribe(res => {
          if (res.status) {
            this.items = res.data;
            if (this.graduateStatusId) {
              this.item = this.items.find(i => +i.graduate_status_id === +this.graduateStatusId)?.graduate_status_id;
            }
            if (this.generateStatus) {
              this.item = this.items.find(i => i.graduate_status_name.toLowerCase() === 'pass')?.graduate_status_id;
            }
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading = false;
          this.ref.detectChanges();
        });
  }

}
