import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  Input,
  Output,
  EventEmitter,
  ChangeDetectorRef,
} from '@angular/core';
import {NbToastrService} from '@nebular/theme';
import {StoreService} from '../../api/store.service';
import {code} from '../../data/code';

@Component({
  selector: 'skr-select-store-uniform-type',
  templateUrl: './select-store-uniform-type.component.html',
  styleUrls: ['./select-store-uniform-type.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectStoreUniformTypeComponent implements OnInit {

  @Input()
  isDisabled = false;

  @Input()
  uniformTypeId = null;

  @Input()
  mandatory = false;

  @Output()
  uniformTypeChanged = new EventEmitter();

  loading = {
    get_uniform_types: false,
  };

  subscriber = {
    get_uniform_types: null,
  };

  uniformTypes = [];
  uniformType = null;

  constructor(
    private toastr: NbToastrService,
    private storeService: StoreService,
    private ref: ChangeDetectorRef,
  ) {
  }

  ngOnInit(): void {
    this.getUniformTypes();
  }

  getUniformTypes(): void {
    this.loading.get_uniform_types = true;

    if (this.subscriber.get_uniform_types) {
      this.subscriber.get_uniform_types.unsubscribe();
    }

    this.subscriber.get_uniform_types = this.storeService.getUniformTypeList(null).subscribe(response => {
      if (response.status) {
        this.uniformTypes = response.data;
      } else {
        this.toastr.danger(response.message, code.error.error);
      }
      this.loading.get_uniform_types = false;
      this.ref.detectChanges();
    }, error => {
      this.loading.get_uniform_types = false;
      this.ref.detectChanges();
    });
  }

  onChangeUniformType(item): void {
    if (!item) {
      this.uniformType = null;
      this.uniformTypeChanged.emit(null);
      return;
    }
    this.uniformType = item;
    this.uniformTypeChanged.emit(item);
  }
}
