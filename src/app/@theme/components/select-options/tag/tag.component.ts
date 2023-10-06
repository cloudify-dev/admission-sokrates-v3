import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
} from '@angular/core';
import {NbToastrService} from '@nebular/theme';
import {LocalStorageService} from '../../../../@core/utils/local-storage.service';
import {code} from '../../../../@core/data/code';
import { InformationService } from '../../../../@core/api/information.service';

@Component({
  selector: 'skr-select-tag',
  templateUrl: './tag.component.html',
  styleUrls: ['./tag.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TagComponent implements OnInit {

  loading = false;

  @Input()
  shape = 'Rectangle';

  @Input()
  size = 'medium';

  @Input()
  placeholder = 'Select Tag';

  @Input()
  isDisabled = false;

  @Output()
  tagChanged = new EventEmitter();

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
    this.getTag();
  }

  onChangeSelected(item) {
    if (!this.selectedItem) {
      this.selectedItem = null;
      this.tagChanged.emit(null);
      return;
    }

    this.tagChanged.emit(item);
  }

  getTag(): void {
    if (this.isDisabled) {
      return;
    }

    this.loading = true;

    if (this.subscriber) {
      this.subscriber.unsubscribe();
    }

    this.subscriber =
      this
        .informationService
        .tagList({
          tag_name: null,
        })
        .subscribe(response => {
          if (response.status) {
            this.items = response.data;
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
