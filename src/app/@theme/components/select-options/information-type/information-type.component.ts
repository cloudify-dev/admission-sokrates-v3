import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
} from '@angular/core';
import {NbToastrService} from '@nebular/theme';
import {LocalStorageService} from '../../../../@core/utils/local-storage.service';
import {code} from '../../../../@core/data/code';
import { InformationService } from '../../../../@core/api/information.service';


@Component({
  selector: 'skr-select-information-type',
  templateUrl: './information-type.component.html',
  styleUrls: ['./information-type.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InformationTypeComponent implements OnInit, OnChanges  {

  loading = false;

  @Input()
  shape = 'Rectangle';

  @Input()
  size = 'medium';

  @Input()
  placeholder = 'Select Information Type';

  @Input()
  isDisabled = false;

  @Input()
  informationTypeId = null;

  @Output()
  informationTypeChanged = new EventEmitter();

  @Output()
  open = new EventEmitter<any>();

  selectedItem = null;
  container = null;
  items = [];
  subscriber: any;
  text = false;

  constructor(
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private localStorageService: LocalStorageService,
    private informationService: InformationService,
  ) { }

  ngOnInit(): void {
    this.getInformationType();
  }

  ngOnChanges(changes): void {
    this.selectedItem = null;
    this.items = [];

    if (
      changes.isDisabled
      || changes.informationTypeId
    ) {
      this.getInformationType();
    }
  }

  onChangeSelected(item): void {
    if (!this.selectedItem) {
      this.selectedItem = null;
      this.informationTypeChanged.emit(null);
      return;
    }

    this.informationTypeChanged.emit(item);
  }

  getInformationType(): void {
    if (this.isDisabled) {
      return;
    }

    this.loading = true;

    if (this.subscriber) {
      this.subscriber.unsubscribe();
    }

    this.subscriber = this.informationService.informationTypeList()
      .subscribe(response => {
        if (response.status) {
          this.items = response.data;
          if (this.informationTypeId) {
            this.selectedItem = this.items.find(item => item.information_type_id === +this.informationTypeId);
          }
        } else {
          this.toastr.danger(response.message, code.error.error);
        }
        this.loading = false;
        this.ref.detectChanges();
      }, error => {
        this.loading = false;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
      });
  }

}
