import {
  Component,
  OnInit,
  OnChanges,
  OnDestroy,
  ChangeDetectionStrategy,
  Input,
  Output,
  EventEmitter,
  ChangeDetectorRef,
  SimpleChanges,
} from '@angular/core';
import { NbToastrService } from '@nebular/theme';
import { TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import { AdmissionService } from '../../api/admission.service';
import { AuthService } from '../../api/auth.service';
import { code } from '../../data/code';

@Component({
  selector: 'skr-select-multiple-school-location',
  templateUrl: './select-multiple-school-location.component.html',
  styleUrls: ['./select-multiple-school-location.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectMultipleSchoolLocationComponent implements OnInit, OnChanges, OnDestroy {
  readonly allOptionId = -1;

  @Input() isDisabled = false;
  @Input() placeholder = 'Select School Location';
  @Input() groupBy = 'school_name';
  @Input() selectedSchoolLocationIds: number[] = [];
  @Input() lockedSchoolLocations: any[] = [];
  @Output() schoolLocationChanged = new EventEmitter();
  @Output() selectedSchoolLocationIdsChange = new EventEmitter<number[]>();

  loading = false;
  items = [];
  selectableItems: any[] = [];
  private availableItems: any[] = [];
  private allSelectedItems: any[] = [];
  selectedValues: number[] = [];
  subscription: Subscription = null;

  constructor(
    private admissionService: AdmissionService,
    private authService: AuthService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private translate: TranslateService,
  ) {}

  ngOnInit(): void {
    this.selectedValues = this.normalizeIds(this.selectedSchoolLocationIds);
    this.getSchoolLocations();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.lockedSchoolLocations) {
      this.updateSelectableItems();
    }
    if (changes.selectedSchoolLocationIds || changes.lockedSchoolLocations) {
      this.syncSelectedValues();
    }
  }

  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

  getSchoolLocations(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }

    this.loading = true;
    this.subscription = this.admissionService
      .getAdmissionFilteredSchoolLevelAndLocations({
        academic_year: null,
        is_multiple_period: false,
        period_id: null,
        period_ids: [],
        angkatan: null,
        skip_user_access_validation: false,
      })
      .subscribe(
        async (res) => {
          if (res.status) {
            const rows = await this.authService.filterItemsByUserAccess(res.data || []);
            this.setSchoolLocations(rows);
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading = false;
          this.ref.detectChanges();
        },
        () => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading = false;
          this.ref.detectChanges();
        },
      );
  }

  setSchoolLocations(rows: any[]): void {
    const uniqueLocations = {};
    rows.forEach((row) => {
      const id = +row.school_location_id;
      if (!id || uniqueLocations[id]) {
        return;
      }
      uniqueLocations[id] = {
        school_location_id: id,
        school_location_name: row.school_location_name || row.school_short_name || row.school_name || '-',
        school_name: row.school_name || '-',
      };
    });

    this.items = [
      {
        school_location_id: this.allOptionId,
        school_location_name: this.translate.instant('main.all'),
        school_name: this.translate.instant('main.all'),
      },
      ...Object.keys(uniqueLocations)
        .map((id) => uniqueLocations[id])
        .sort((a, b) => a.school_location_name.localeCompare(b.school_location_name)),
    ];
    this.updateSelectableItems();
    this.syncSelectedValues();
  }

  onChangeSchoolLocation(values: number[]): void {
    const normalizedValues = this.normalizeIds(values);
    const selectedAll = normalizedValues.includes(this.allOptionId);
    const previouslySelectedAll = this.selectedValues.includes(this.allOptionId);
    let selectedIds: number[];

    if (selectedAll && !previouslySelectedAll) {
      this.selectedValues = [this.allOptionId];
      selectedIds = this.getAllSchoolLocationIds();
    } else {
      selectedIds = normalizedValues.filter((id) => id !== this.allOptionId);
      this.selectedValues = selectedIds;
    }

    const combinedIds = Array.from(new Set([...this.lockedSchoolLocationIds, ...selectedIds]));
    this.selectedSchoolLocationIds = combinedIds;
    this.updateDropdownItems();
    this.selectedSchoolLocationIdsChange.emit([...combinedIds]);
    this.schoolLocationChanged.emit([...combinedIds]);
    this.ref.markForCheck();
  }

  private syncSelectedValues(): void {
    const selectedIds = this.normalizeIds(this.selectedSchoolLocationIds).filter(
      (id) => !this.lockedSchoolLocationIds.includes(id),
    );
    const allIds = this.getAllSchoolLocationIds();
    this.selectedValues =
      allIds.length > 0 && allIds.every((id) => selectedIds.includes(id)) ? [this.allOptionId] : selectedIds;
    this.updateDropdownItems();
    this.ref.markForCheck();
  }

  private getAllSchoolLocationIds(): number[] {
    return this.availableItems.map((item) => +item.school_location_id).filter((id) => id > 0);
  }

  get lockedSchoolLocationIds(): number[] {
    return this.normalizeIds((this.lockedSchoolLocations || []).map((location) => location.school_location_id));
  }

  private updateSelectableItems(): void {
    const lockedIds = this.lockedSchoolLocationIds;
    const available = this.items.filter(
      (item) => item.school_location_id > 0 && !lockedIds.includes(item.school_location_id),
    );
    this.availableItems = available.length
      ? [this.items.find((item) => item.school_location_id === this.allOptionId), ...available].filter(Boolean)
      : [];
    this.allSelectedItems = this.availableItems.filter((item) => item.school_location_id === this.allOptionId);
    this.updateDropdownItems();
  }

  private updateDropdownItems(): void {
    // Keep All available for rendering its chip; hideSelected hides it in the dropdown.
    // Store the full available list separately so the payload still includes every ID.
    this.selectableItems = this.selectedValues.includes(this.allOptionId) ? this.allSelectedItems : this.availableItems;
  }

  private normalizeIds(values: any): number[] {
    const ids = Array.isArray(values) ? values : [];
    return Array.from(new Set(ids.map(Number).filter((id) => Number.isInteger(id))));
  }
}
