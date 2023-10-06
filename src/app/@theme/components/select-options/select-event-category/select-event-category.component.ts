import {
  Component,
  OnInit,
  EventEmitter,
  ChangeDetectionStrategy,
  Input,
  Output,
  ChangeDetectorRef, OnChanges, SimpleChanges,
} from '@angular/core';
import {DateService} from '../../../../@core/api/date.service';

@Component({
  selector: 'skr-select-event-category',
  templateUrl: './select-event-category.component.html',
  styleUrls: ['./select-event-category.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectEventCategoryComponent implements OnInit, OnChanges {

  @Input()
  isDisabled = false;

  @Input()
  placeholder = null;

  @Input()
  eventCategoryId = null;

  @Output()
  eventCategoryChanged = new EventEmitter();

  loading = false;

  items = [];
  selectedItem = null;

  constructor(
    private ref: ChangeDetectorRef,
    private dateService: DateService,
  ) { }

  ngOnInit(): void {
    this.getEventCategories();
  }

  getEventCategories(): void {
    this.loading = true;
    this.dateService.selectEventCategories()
      .subscribe(res => {
        if (res.status) {
          this.items = res.data;
          if (this.eventCategoryId) {
            this.selectedItem = this.items.find(i => i.event_category_id === this.eventCategoryId);
          }
        }
        this.loading = false;
        this.ref.detectChanges();
      }, err => {
        this.loading = false;
        this.ref.detectChanges();
      });
  }

  onChangeSelected(item): void {
    this.eventCategoryChanged.emit(item);
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.selectedItem = null;
    this.items = [];

    if (changes.eventCategoryId) {
      this.getEventCategories();
    }
  }

}
