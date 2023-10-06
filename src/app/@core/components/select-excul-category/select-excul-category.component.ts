import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Output,
  Input,
  EventEmitter,
  OnChanges,
  SimpleChanges,
} from '@angular/core';
import {ExtracurricularService} from '../../api/extracurricular.service';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../data/code';

@Component({
  selector: 'skr-select-excul-category',
  templateUrl: './select-excul-category.component.html',
  styleUrls: ['./select-excul-category.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectExculCategoryComponent implements OnInit, OnChanges {

  @Input()
  placeholder = 'Select Extracurricular Category';

  @Input()
  disable = false;

  @Input()
  exculId = null;

  @Output()
  exculChange = new EventEmitter();

  loading = false;

  item = null;
  items = null;

  constructor(
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private exculService: ExtracurricularService,
  ) { }

  ngOnInit(): void {
    this.getExculs();
  }

  getExculs(): void {
    this.loading = true;
    this.exculService.selectExculCategories()
      .subscribe(res => {
        if (res.status) {
          this.items = res.data;
          if (this.exculId) {
            this.item = this.items.find(i => +i.category_id === +this.exculId);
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

  onChangeSelected(item) {
    this.exculChange.emit(item);
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.item = null;
    this.items = null;

    if (changes.exculId) {
      this.getExculs();
    }
  }

}
