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
import {ExtracurricularService} from '../../../../@core/api/extracurricular.service';
import {code} from '../../../../@core/data/code';

@Component({
  selector: 'skr-select-extracurricular',
  templateUrl: './select-extracurricular.component.html',
  styleUrls: ['./select-extracurricular.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectExtracurricularComponent implements OnInit, OnChanges {

  loading = false;

  @Input()
  multiple = false;

  @Input()
  placeholder = 'Select Extracurricular';

  @Input()
  isDisabled = false;

  @Input()
  exculId = null;

  @Input()
  academicYear = null;

  @Input()
  schoolLocationId = null;

  @Output()
  extracurricularChanged = new EventEmitter();

  selectedItem = null;
  container = null;
  items = [];
  subscriber: any;
  text = false;

  constructor(
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private exculService: ExtracurricularService,
    ) { }

  ngOnInit(): void {
    this.getExtracurricular();
  }

  onChangeSelected(item): void {
    if (!this.selectedItem) {
      this.selectedItem = null;
      this.extracurricularChanged.emit(null);
      return;
    }

    this.extracurricularChanged.emit(item);
  }

  getExtracurricular(): void {
    if (this.isDisabled) {
      return;
    }


    if (this.subscriber) {
      this.subscriber.unsubscribe();
    }

    this.loading = true;
    this.subscriber = this.exculService
      .selectExtracurricular({
        academic_year: this.academicYear,
        school_location_id: this.schoolLocationId,
      })
      .subscribe(response => {
        if (response.status) {
          this.items = response.data;
          if (this.exculId) {
            this.selectedItem = this.items.find(i => +i.excul_id === +this.exculId);
          }
        } else {
          this.toastr.danger(response.message, code.error.error);
        }
        this.loading = false;
        this.ref.detectChanges();
      }, error => {
        this.loading = false;
        this.ref.detectChanges();
      });
  }

  ngOnChanges(changes): void {
    this.selectedItem = null;
    this.items = [];

    if (
      changes.exculId
      || changes.isDisabled
      || changes.academicYear
      || changes.schoolLocationId
    ) {
      this.getExtracurricular();
    }
  }

}
