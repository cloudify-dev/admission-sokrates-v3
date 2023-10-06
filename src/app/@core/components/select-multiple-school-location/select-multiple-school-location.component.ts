import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  Input,
  Output,
  EventEmitter,
  ChangeDetectorRef,
} from '@angular/core';
import {AcademicService} from '../../api/academic.service';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../data/code';

@Component({
  selector: 'skr-select-multiple-school-location',
  templateUrl: './select-multiple-school-location.component.html',
  styleUrls: ['./select-multiple-school-location.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectMultipleSchoolLocationComponent implements OnInit {

  @Input() isDisabled = false;
  @Input() placeholder = 'Select School Location';
  @Input() groupBy = 'school_name';
  @Output() schoolLocationChanged = new EventEmitter();

  loading = false;
  items = [];
  item = null;
  subscription = null;

  constructor(
    private academicService: AcademicService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
  ) { }

  ngOnInit(): void {
    this.getSchoolLocations();
  }

  getSchoolLocations(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }

    this.loading = true;
    this.subscription =
      this
        .academicService
        .getFilteredSchoolLevelAndLocations({
          academic_year: null,
          period_id: null,
          angkatan: null,
        })
        .subscribe(res => {
          if (res.status) {
            this.items = res.data;
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading = false;
          this.ref.detectChanges();
        });
  }

  onChangeSchoolLocation(item: any): void {
    this.schoolLocationChanged.emit(item);
  }

}
