import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  Input,
  Output,
  EventEmitter,
  ChangeDetectorRef, SimpleChanges, OnChanges,
} from '@angular/core';
import {NbToastrService} from '@nebular/theme';
import {AssetService} from '../../api/asset.service';
import {code} from '../../data/code';

@Component({
  selector: 'skr-select-transportation',
  templateUrl: './select-transportation.component.html',
  styleUrls: ['./select-transportation.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectTransportationComponent implements OnInit, OnChanges {

  @Input()
  placeholder = 'Select Transportation';

  @Input()
  isDisabled = false;

  @Input()
  transportationId = null;

  @Output()
  transportationChange = new EventEmitter();

  loading = false;

  item = null;
  items = null;

  constructor(
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private assetService: AssetService,
  ) { }

  ngOnInit(): void {
    this.getTransportation();
  }

  getTransportation(): void {
    this.loading = true;
    this.assetService.transportationList(null)
      .subscribe(res => {
        if (res.status) {
          this.items = res.data;
          if (this.transportationId) {
            this.item = this.items.find(i => +i.transportation_id === +this.transportationId);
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

  onChangeTransportation(item): void {
    this.transportationChange.emit(item);
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.item = null;
    this.items = null;

    if (changes.transportationId || changes.isDisabled) {
      this.getTransportation();
    }
  }


}
