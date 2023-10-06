import {
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import {AcademicService} from '../../../../@core/api/academic.service';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../../../@core/data/code';

@Component({
  selector: 'skr-select-pathway',
  templateUrl: './pathway.component.html',
  styleUrls: ['./pathway.component.scss'],
})
export class PathwayComponent implements OnInit, OnChanges {

  @Input()
  all = false;

  @Input()
  isEdit = false;

  @Input()
  placeholder = 'Select Pathway';

  @Input()
  shape = 'Rectangle';

  @Input()
  size = 'medium';

  @Input()
  pathway_id = null;

  @Input()
  isFullWidth = false;

  @Input()
  multiple = false;

  @Input()
  isDisabled = false;

  @Output()
  pathwayChanged = new EventEmitter();

  selectedItem = null;
  items = [];
  text = false;
  loading = false;

  constructor(
    private academicService: AcademicService,
    private toastr: NbToastrService,
    private cd: ChangeDetectorRef,
  ) {
  }

  ngOnInit(): void {
    this.getPathways();
  }

  onChangeSelected(item) {
    this.selectedItem = item;

    this.pathwayChanged.emit(item);
  }

  getPathways() {
    this.loading = true;
    this.academicService.getPathways()
      .subscribe(res => {

        if (res.status) {
          this.items = res.data.slice();

          if (this.pathway_id) {
            this.selectedItem = this.items.find(t => t.pathway_id === this.pathway_id);

            this.pathwayChanged.emit(this.selectedItem);
          }
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading = false;
        this.cd.detectChanges();
      }, err => {

      });
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.items = [];
    this.selectedItem = null;
    if (changes.isDisable || changes.pathway_id) {
      this.getPathways();
    }
  }
}
