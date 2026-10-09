import { ChangeDetectionStrategy, ChangeDetectorRef, Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { NbToastrService } from '@nebular/theme';
import { Subscription } from 'rxjs';
import { TranslateService } from '@ngx-translate/core';
import { AdmissionService } from '../../../../@core/api/admission.service';
import { AuthService } from '../../../../@core/api/auth.service';
import { code } from '../../../../@core/data/code';

interface SchoolLocationOption {
  school_location_id: number;
  school_location_name: string;
  school_name: string;
}

@Component({
  selector: 'skr-school-location-multi-select',
  templateUrl: './school-location-multi-select.component.html',
  styleUrls: ['./school-location-multi-select.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SchoolLocationMultiSelectComponent implements OnInit, OnDestroy {
  readonly allOptionId = -1;

  @Input() selectedSchoolLocationIds: number[] = [];
  @Output() selectedSchoolLocationIdsChange = new EventEmitter<number[]>();

  items: SchoolLocationOption[] = [];
  selectedValues: number[] = [];
  loading = false;
  private schoolSubscription: Subscription = null;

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

  ngOnDestroy(): void {
    if (this.schoolSubscription) {
      this.schoolSubscription.unsubscribe();
    }
  }

  getSchoolLocations(): void {
    this.loading = true;
    this.schoolSubscription = this.admissionService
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
    const locations = {};

    rows.forEach((row) => {
      const id = +row.school_location_id;
      if (!id || locations[id]) {
        return;
      }

      locations[id] = {
        school_location_id: id,
        school_location_name: row.school_location_name || row.school_short_name || row.school_name || '-',
        school_name: row.school_name || '-',
      };
    });

    const schoolLocations = Object.keys(locations)
      .map((id) => locations[id] as SchoolLocationOption)
      .sort((a, b) => a.school_location_name.localeCompare(b.school_location_name));

    this.items = [
      {
        school_location_id: this.allOptionId,
        school_location_name: this.translate.instant('main.all'),
        school_name: this.translate.instant('main.all'),
      },
      ...schoolLocations,
    ];
    this.syncSelectedValues();
  }

  onSelectionChange(values: number[]): void {
    const selectedValues = this.normalizeIds(values);
    const allIds = this.getAllSchoolLocationIds();
    const previouslySelectedAll = this.selectedValues.indexOf(this.allOptionId) >= 0;
    const selectedAll = selectedValues.indexOf(this.allOptionId) >= 0;

    if (selectedAll && !previouslySelectedAll) {
      this.selectedValues = [this.allOptionId];
      this.emitSelection(allIds);
      return;
    }

    const individualIds = selectedValues.filter((id) => id !== this.allOptionId);
    this.selectedValues = individualIds;
    this.emitSelection(individualIds);
  }

  private syncSelectedValues(): void {
    const selectedIds = this.normalizeIds(this.selectedSchoolLocationIds);
    const allIds = this.getAllSchoolLocationIds();
    const hasSelectedAll = allIds.length > 0 && allIds.every((id) => selectedIds.indexOf(id) >= 0);

    this.selectedValues = hasSelectedAll ? [this.allOptionId] : selectedIds;
    this.ref.markForCheck();
  }

  private getAllSchoolLocationIds(): number[] {
    return this.items
      .map((item) => item.school_location_id)
      .filter((id) => id !== this.allOptionId);
  }

  private emitSelection(ids: number[]): void {
    this.selectedSchoolLocationIds = [...ids];
    this.selectedSchoolLocationIdsChange.emit([...ids]);
    this.ref.markForCheck();
  }

  private normalizeIds(ids: any[]): number[] {
    return Array.from(new Set((ids || []).map(Number).filter((id) => !isNaN(id))));
  }
}
