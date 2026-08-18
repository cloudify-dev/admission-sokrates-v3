import { ChangeDetectionStrategy, ChangeDetectorRef, Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { NbToastrService } from '@nebular/theme';
import { TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import { AdmissionService } from '../../api/admission.service';

export interface CopyBatchSourceOption {
  type: 'draft' | 'existing';
  label: string;
  groupLabel: string;
  value: string;
  draftIndex?: number;
  batch?: any;
}

@Component({
  selector: 'skr-copy-batch-source',
  templateUrl: './copy-batch-source.component.html',
  styleUrls: ['./copy-batch-source.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CopyBatchSourceComponent implements OnInit, OnDestroy {
  @Input() placeholder = '';
  @Input() disabled = false;
  @Output() copySource = new EventEmitter<CopyBatchSourceOption>();

  selectedSource: CopyBatchSourceOption = null;
  options: CopyBatchSourceOption[] = [];
  loading = false;

  private draftSourceOptions: any[] = [];
  private existingSources: any[] = [];
  private subscription: Subscription = null;

  @Input()
  set draftSources(value: any[]) {
    this.draftSourceOptions = value || [];
    this.rebuildOptions();
  }

  constructor(
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private translate: TranslateService,
    private ref: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.loadExistingSources();
  }

  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

  loadExistingSources(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }

    this.loading = true;
    this.subscription = this.admissionService.batchCopySources({}, true).subscribe(
      (res) => {
        this.existingSources = res && res.status ? res.data || [] : [];
        if (res && !res.status) {
          this.toastr.warning(
            res.message || this.translate.instant('other.menu_admission.batch.bulk_add.copy_source_load_failed'),
          );
        }
        this.loading = false;
        this.rebuildOptions();
        this.ref.detectChanges();
      },
      () => {
        this.existingSources = [];
        this.loading = false;
        this.toastr.warning(this.translate.instant('other.menu_admission.batch.bulk_add.copy_source_load_failed'));
        this.rebuildOptions();
        this.ref.detectChanges();
      },
    );
  }

  onCopy(): void {
    if (!this.selectedSource) {
      return;
    }

    this.copySource.emit(this.selectedSource);
    this.selectedSource = null;
  }

  private rebuildOptions(): void {
    const draftGroup = this.translate.instant('other.menu_admission.batch.bulk_add.copy_source_current_batches');
    const draftOptions = (this.draftSourceOptions || []).map((source) => ({
      type: 'draft' as 'draft',
      label: source.label,
      groupLabel: draftGroup,
      value: `draft-${source.draftIndex !== undefined ? source.draftIndex : source.value}`,
      draftIndex: source.draftIndex !== undefined ? source.draftIndex : source.value,
    }));

    const existingOptions = (this.existingSources || [])
      .slice()
      .sort((first, second) => this.compareExistingSources(first, second))
      .map((batch) => ({
        type: 'existing' as 'existing',
        label: this.buildExistingLabel(batch),
        groupLabel:
          batch.academic_year ||
          this.translate.instant('other.menu_admission.batch.bulk_add.copy_source_existing_unknown_year'),
        value: `existing-${batch.batch_id}-${batch.school_location_id}-${batch.school_level_id}`,
        batch,
      }));

    this.options = [...draftOptions, ...existingOptions];
  }

  private compareExistingSources(first: any, second: any): number {
    const firstYear = first.academic_year || '';
    const secondYear = second.academic_year || '';
    const yearCompare = secondYear.localeCompare(firstYear);
    if (yearCompare !== 0) {
      return yearCompare;
    }

    return (
      (first.batch_name || '').localeCompare(second.batch_name || '') ||
      (first.school_name || '').localeCompare(second.school_name || '') ||
      (first.school_location_name || first.school_short_name || '').localeCompare(
        second.school_location_name || second.school_short_name || '',
      )
    );
  }

  private buildExistingLabel(batch: any): string {
    const batchName = batch.batch_name || this.translate.instant('other.menu_admission.batch.bulk_add.batch');
    const schoolName = batch.school_location_name || batch.school_short_name || batch.school_level_name;
    return schoolName ? `${batchName} - ${schoolName}` : batchName;
  }
}
