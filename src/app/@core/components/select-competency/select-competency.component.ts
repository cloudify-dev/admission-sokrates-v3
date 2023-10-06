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
import {ScoringService} from '../../api/scoring.service';
import {code} from '../../data/code';
import {LocalStorageService} from '../../utils/local-storage.service';

@Component({
  selector: 'skr-select-competency',
  templateUrl: './select-competency.component.html',
  styleUrls: ['./select-competency.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectCompetencyComponent implements OnInit, OnChanges {

  localStorageName = 'client.select_competency';

  @Input()
  isMultipleSubject = false;

  @Input()
  subjectIds = [];

  @Input()
  subjectId = null;

  @Input()
  competencyLevel = 1;

  @Input()
  competency = null;

  @Output()
  competencyChange = new EventEmitter();

  @Input()
  usingLocalStorage = true;

  subscription = {
    competencies: null,
  };

  loading = false;

  item = null;
  items = [];

  constructor(
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private localStorageService: LocalStorageService,
    private scoringService: ScoringService,
  ) {
  }

  ngOnInit(): void {
  }

  ngOnChanges(changes): void {
    this.item = null;
    this.items = [];

    if (
      changes.subjectId
      || changes.competencyLevel
      || changes.isMultipleSubject
      || changes.subjectIds
    ) {
      this.getItems();
    }
  }

  getItems() {
    if (!this.competencyLevel || this.subjectIds.length === 0) {
      return;
    }

    if (this.subscription.competencies && !this.subscription.competencies.closed) {
      this.subscription.competencies.unsubscribe();
    }

    this.loading = true;
    this.subscription.competencies =
      this
        .scoringService
        .competencyCategory({
          subject_ids: this.subjectIds,
          competency_level: this.competencyLevel,
        })
        .subscribe(res => {
          if (res.status) {
            this.items = res.data;
            this.onCheckLocalStorage();
          } else {
            this.toastr.danger(res.message || code.error.internal_server_error, code.error.error);
          }
          this.loading = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);

          this.loading = false;
          this.ref.detectChanges();
        });
  }

  onChangeSelected($event) {
    this.competencyChange.emit($event);

    this.onSaveLocalStorage($event);
  }

  onCheckLocalStorage() {
    if (!this.localStorageName || !this.usingLocalStorage) {
      return;
    }

    this.localStorageService
      .getItem<any>(this.localStorageName)
      .subscribe(res => {

        if (!res) {
          return;
        }

        const item = this.items.find(i => i.competency_id === res.competency_id);
        if (item) {

          this.item = item;
          this.competencyChange.emit(this.item);
        }

      }, error => {
        this.toastr.danger(error);
      });
  }

  onSaveLocalStorage(item) {
    if (!this.item || !this.usingLocalStorage) {
      return;
    }

    if (!item) {
      this.localStorageService.removeItem(this.localStorageName)
        .subscribe();

      return;
    }

    this.localStorageService
      .setItem(this.localStorageName, {
        competency_id: item.competency_id,
      })
      .subscribe();
  }
}
