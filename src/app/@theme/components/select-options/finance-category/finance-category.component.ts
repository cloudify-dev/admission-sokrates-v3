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
  selector: 'skr-finance-category',
  templateUrl: './finance-category.component.html',
  styleUrls: ['./finance-category.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FinanceCategoryComponent implements OnInit, OnChanges {

  @Input()
  placeholder = 'Select Finance Category';

  @Input()
  isDisabled = false;

  @Input()
  category = null;

  @Output()
  categoryChanged = new EventEmitter();

  loading = false;

  item = null;
  items = null;
  constructor(
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private financeService: FinanceService,
  ) { }

  ngOnInit(): void {
    this.getCategory();
  }
  ngOnChanges(changes: SimpleChanges): void {
    this.item = null;
    this.items = null;

    if (changes.category || changes.isDisabled) {
      this.getCategory();
    }
  }

  getCategory(): void {
    this.loading = true;
    this.financeService.categoryList()
      .subscribe(res => {
        if (res.status) {
          this.items = res.data;
          if (this.category) {
            this.item = this.items.find(i => +i.category === +this.category);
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

  onChangeCategory(item): void {
    this.categoryChanged.emit(item);
  }



}
