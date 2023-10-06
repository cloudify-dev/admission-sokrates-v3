import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
} from '@angular/core';
import {AcademicService} from '../../../../@core/api/academic.service';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../../../@core/data/code';
import {Subscription} from 'rxjs';

@Component({
  selector: 'skr-select-school-level-relation',
  templateUrl: './school-level-relation.component.html',
  styleUrls: ['./school-level-relation.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SchoolLevelRelationComponent implements OnInit {

  @Input() schoolLocationId = null;
  @Input() schoolLevelId = null;
  @Input()
  placeholder = 'Select School Location';

  @Input()
  shape = 'Rectangle';

  @Input()
  size = 'medium';

  @Input()
  multiple = false;

  @Input()
  isDisabled = false;

  @Output()
  schoolLevelRelationChanged = new EventEmitter();

  selectedItem = null;
  items = [];

  subscription: Subscription;
  loading = false;

  constructor(
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private academicService: AcademicService,
  ) {
  }

  ngOnInit(): void {
    this.getSchoolLevelRelations();
  }

  onChangeSelected(item) {
    this.selectedItem = item;

    this.schoolLevelRelationChanged.emit(item);
  }

  getSchoolLevelRelations() {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }

    this.loading = true;
    this.subscription =
    this.academicService.getFilteredSchoolLevelRelations()
      .subscribe(res => {
        if (res.status) {
          this.items = res.data.slice();
          if (this.schoolLevelId && this.schoolLocationId) {
            this.selectedItem = this.items.find(i => +i.school_level_id === +this.schoolLevelId && +i.school_location_id === +this.schoolLocationId);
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

}
