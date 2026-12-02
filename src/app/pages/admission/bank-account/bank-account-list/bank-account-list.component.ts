import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  ViewChild,
} from '@angular/core';
import { AbstractControl, FormControl, FormGroup, Validators } from '@angular/forms';
import { NbToastrService } from '@nebular/theme';
import { TranslateService } from '@ngx-translate/core';
import { SortDirection } from '@swimlane/ngx-datatable';
import { Subscription } from 'rxjs';
import { debounceTime } from 'rxjs/operators';
import { AdmissionService } from '../../../../@core/api/admission.service';
import { AuthService } from '../../../../@core/api/auth.service';
import { code } from '../../../../@core/data/code';
import { PageParam } from '../../../../@core/data/page';
import {
  PERMISSION_ADMISSION_BANK_ACCOUNT_ADD,
  PERMISSION_ADMISSION_BANK_ACCOUNT_DELETE,
  PERMISSION_ADMISSION_BANK_ACCOUNT_EDIT,
  PERMISSION_ADMISSION_BANK_ACCOUNT_VIEW,
} from '../../../../@core/data/permissions';
import {
  deleteDummyBankAccount,
  DummyBank,
  DummyBankAccount,
  DUMMY_BANKS,
  DUMMY_SCHOOL_LOCATIONS,
  listDummyBankAccounts,
  upsertDummyBankAccount,
} from '../../../../@core/dummy/dummy-data';
import { SortableColumn, SortEvent } from '../../../../@theme/directives/sortable-column.directive';

@Component({
  selector: 'skr-bank-account-list',
  templateUrl: './bank-account-list.component.html',
  styleUrls: ['./bank-account-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BankAccountListComponent implements OnInit, OnDestroy {
  @ViewChild('dataTable') dataTable: ElementRef;

  pageParam = new PageParam({
    sorts: [{ prop: 'bank_name', dir: SortDirection.asc }],
  });

  loading = {
    page: 0,
    save: false,
    banks: false,
    delete: {} as Record<number, boolean>,
  };

  subscription: {
    search: Subscription | null;
    banks: Subscription | null;
  } = {
    search: null,
    banks: null,
  };

  permissions = {
    add: PERMISSION_ADMISSION_BANK_ACCOUNT_ADD,
    edit: PERMISSION_ADMISSION_BANK_ACCOUNT_EDIT,
    delete: PERMISSION_ADMISSION_BANK_ACCOUNT_DELETE,
    view: PERMISSION_ADMISSION_BANK_ACCOUNT_VIEW,
  };

  rows: DummyBankAccount[] = [];
  banks: DummyBank[] = [...DUMMY_BANKS];
  currentPage = 1;
  columns: Array<SortableColumn> = [
    { prop: 'bank_name', header: 'other.menu_admission.bank_account.list.bank_name', sortable: true },
    { prop: 'account_number', header: 'other.menu_admission.bank_account.list.account_number', sortable: true },
    { prop: 'account_holder_name', header: 'other.menu_admission.bank_account.list.account_holder', sortable: true },
    { prop: 'scope_type', header: 'other.menu_admission.bank_account.list.scope', sortable: false },
    { prop: 'school_location_names', header: 'other.menu_admission.bank_account.list.schools', sortable: false },
    { prop: 'is_active', header: 'other.menu_admission.bank_account.list.status', sortable: false },
    { prop: 'actions', header: 'other.menu_admission.bank_account.list.action', sortable: false },
  ];

  search: FormControl = new FormControl(null);
  form: FormGroup;
  editing = false;

  drawerOpen = false;
  drawerVisible = false;
  private openAnimFrame: number = null;
  private closeTimer: any = null;
  private hydratingForm = false;

  statusClassMap: { [key: string]: string } = {
    true: 'skr-list-status-pill--active',
    false: 'skr-list-status-pill--inactive',
  };

  constructor(
    public auth: AuthService,
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private translate: TranslateService,
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadBanks();
    this.filter();
    this.setPage(1, true);
  }

  ngOnDestroy(): void {
    if (this.subscription.search) {
      this.subscription.search.unsubscribe();
    }
    if (this.subscription.banks) {
      this.subscription.banks.unsubscribe();
    }
    this.clearDrawerTimers();
    document.body.classList.remove('skr-bank-account-drawer-open');
  }

  get displayRows(): DummyBankAccount[] {
    return this.rows || [];
  }

  initForm(): void {
    this.form = new FormGroup({
      bank_account_id: new FormControl(null),
      bank_code: new FormControl(null, [Validators.required]),
      bank_name: new FormControl(null, [Validators.required]),
      account_number: new FormControl(null, [Validators.required, Validators.pattern(/^[0-9]+$/)]),
      account_holder_name: new FormControl(null, [Validators.required]),
      scope_type: new FormControl('foundation', [Validators.required]),
      school_location_ids: new FormControl([]),
      is_active: new FormControl(true),
      notes: new FormControl(''),
    });

    this.form.get('scope_type').valueChanges.subscribe((scope) => {
      const control = this.form.get('school_location_ids');
      if (scope === 'schools') {
        control.setValidators([Validators.required, this.atLeastOneSchoolValidator]);
      } else {
        control.clearValidators();
        control.setValue([]);
      }
      control.updateValueAndValidity();
      this.ref.markForCheck();
    });

    this.form.get('bank_code').valueChanges.subscribe((bankCode) => {
      if (this.hydratingForm) {
        return;
      }
      this.onBankCodeChange(bankCode);
    });
  }

  private atLeastOneSchoolValidator = (control: AbstractControl) => {
    const value = control.value;
    return Array.isArray(value) && value.length > 0 ? null : { required: true };
  };

  loadBanks(): void {
    this.loading.banks = true;
    if (this.subscription.banks) {
      this.subscription.banks.unsubscribe();
    }
    this.subscription.banks = this.admissionService.bankList().subscribe(
      (res) => {
        this.loading.banks = false;
        if (res?.status && Array.isArray(res.data) && res.data.length) {
          this.banks = res.data;
        } else {
          this.banks = [...DUMMY_BANKS];
        }
        this.ref.markForCheck();
      },
      () => {
        this.loading.banks = false;
        this.banks = [...DUMMY_BANKS];
        this.ref.markForCheck();
      },
    );
  }

  onBankCodeChange(bankCode: string): void {
    const bank = this.banks.find((b) => b.bank_code === bankCode);
    this.form.get('bank_name').setValue(bank ? bank.bank_name : null, { emitEvent: false });
    this.ref.markForCheck();
  }

  filter(): void {
    if (this.subscription.search) {
      this.subscription.search.unsubscribe();
    }
    this.subscription.search = this.search.valueChanges.pipe(debounceTime(400)).subscribe(() => {
      this.setPage(1, true);
    });
  }

  getStatusClass(isActive: boolean): string {
    return this.statusClassMap[String(!!isActive)] || 'skr-list-status-pill--neutral';
  }

  scopeLabel(row: DummyBankAccount): string {
    if (row.scope_type === 'foundation') {
      return this.translate.instant('other.menu_admission.bank_account.scope.foundation');
    }
    return this.translate.instant('other.menu_admission.bank_account.scope.schools');
  }

  schoolsLabel(row: DummyBankAccount): string {
    if (row.scope_type === 'foundation') {
      return this.translate.instant('other.menu_admission.bank_account.scope.all_schools');
    }
    return (row.school_location_names || []).join(', ') || '-';
  }

  onSort(event: SortEvent): void {
    if (!event) {
      return;
    }
    this.pageParam.sorts = [
      { prop: event.prop, dir: event.dir === SortDirection.desc ? SortDirection.desc : SortDirection.asc },
    ];
    this.setPage(1, true);
  }

  setPage(pageNumber: number = 1, reset = false): void {
    this.loading.page++;
    this.ref.markForCheck();

    const nextPage = reset ? 1 : pageNumber || this.currentPage || 1;
    this.currentPage = nextPage;
    this.pageParam.size = 50;
    this.pageParam.page_number = nextPage - 1;
    this.pageParam.offset = (nextPage - 1) * this.pageParam.size;

    let data = listDummyBankAccounts(this.search.value);
    const sort = this.pageParam.sorts && this.pageParam.sorts[0];
    if (sort && sort.prop) {
      data = [...data].sort((a, b) => {
        const av = (a as any)[sort.prop] ?? '';
        const bv = (b as any)[sort.prop] ?? '';
        const cmp = String(av).localeCompare(String(bv), undefined, { numeric: true });
        return sort.dir === SortDirection.desc ? -cmp : cmp;
      });
    }

    this.pageParam.total_elements = data.length;
    this.rows = data.slice(this.pageParam.offset, this.pageParam.offset + this.pageParam.size);
    this.loading.page = Math.max(0, this.loading.page - 1);
    this.ref.markForCheck();
  }

  onSchoolLocationIdsChange(ids: number[]): void {
    this.form.get('school_location_ids').setValue(ids || []);
    this.form.get('school_location_ids').markAsTouched();
    this.ref.markForCheck();
  }

  openAdd(): void {
    this.editing = false;
    this.resetForm();
    this.openDrawer();
  }

  openEdit(row: DummyBankAccount): void {
    this.editing = true;
    this.hydratingForm = true;
    this.form.reset({
      bank_account_id: row.bank_account_id,
      bank_code: row.bank_code || this.findBankCodeByName(row.bank_name),
      bank_name: row.bank_name,
      account_number: row.account_number,
      account_holder_name: row.account_holder_name,
      scope_type: row.scope_type,
      school_location_ids: [...(row.school_location_ids || [])],
      is_active: row.is_active,
      notes: row.notes || '',
    });
    this.hydratingForm = false;
    this.openDrawer();
  }

  private findBankCodeByName(bankName: string): string {
    const found = this.banks.find((b) => b.bank_name.toLowerCase() === String(bankName || '').toLowerCase());
    return found ? found.bank_code : null;
  }

  private resetForm(): void {
    this.hydratingForm = true;
    this.form.reset({
      bank_account_id: null,
      bank_code: null,
      bank_name: null,
      account_number: null,
      account_holder_name: null,
      scope_type: 'foundation',
      school_location_ids: [],
      is_active: true,
      notes: '',
    });
    this.hydratingForm = false;
  }

  openDrawer(): void {
    this.clearDrawerTimers();
    this.drawerOpen = true;
    this.drawerVisible = false;
    document.body.classList.add('skr-bank-account-drawer-open');
    this.ref.markForCheck();

    this.openAnimFrame = requestAnimationFrame(() => {
      this.openAnimFrame = requestAnimationFrame(() => {
        this.drawerVisible = true;
        this.ref.markForCheck();
      });
    });
  }

  closeDrawer(): void {
    if (this.loading.save) {
      return;
    }
    this.hideDrawer();
  }

  private hideDrawer(after?: () => void): void {
    this.clearDrawerTimers();
    this.drawerVisible = false;
    this.ref.markForCheck();

    this.closeTimer = setTimeout(() => {
      this.drawerOpen = false;
      document.body.classList.remove('skr-bank-account-drawer-open');
      if (after) {
        after();
      }
      this.ref.markForCheck();
    }, 260);
  }

  private clearDrawerTimers(): void {
    if (this.openAnimFrame != null) {
      cancelAnimationFrame(this.openAnimFrame);
      this.openAnimFrame = null;
    }
    if (this.closeTimer) {
      clearTimeout(this.closeTimer);
      this.closeTimer = null;
    }
  }

  private resolveSchoolNames(ids: number[]): string[] {
    return (ids || []).map((id) => {
      const found = DUMMY_SCHOOL_LOCATIONS.find((s) => s.school_location_id === id);
      return (found && found.school_location_name) || `Campus ${id}`;
    });
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.toastr.warning(
        this.translate.instant('other.menu_admission.bank_account.form.required_fields'),
        code.warning.warning,
      );
      return;
    }

    this.loading.save = true;
    this.ref.markForCheck();

    const value = this.form.getRawValue();
    const scopeType: 'foundation' | 'schools' = value.scope_type;
    const schoolIds = scopeType === 'schools' ? value.school_location_ids || [] : [];

    upsertDummyBankAccount({
      bank_account_id: value.bank_account_id || undefined,
      bank_code: value.bank_code,
      bank_name: String(value.bank_name).trim(),
      account_number: String(value.account_number).trim(),
      account_holder_name: String(value.account_holder_name).trim(),
      scope_type: scopeType,
      school_location_ids: schoolIds,
      school_location_names: this.resolveSchoolNames(schoolIds),
      is_active: !!value.is_active,
      notes: value.notes || '',
    });

    this.loading.save = false;
    this.toastr.success(
      this.translate.instant(
        this.editing
          ? 'other.menu_admission.bank_account.form.updated'
          : 'other.menu_admission.bank_account.form.created',
      ),
      code.success.success,
    );
    this.hideDrawer(() => {
      this.setPage(this.editing ? this.currentPage : 1, !this.editing);
    });
  }

  delete(bankAccountId: number): void {
    this.loading.delete[bankAccountId] = true;
    deleteDummyBankAccount(bankAccountId);
    this.loading.delete[bankAccountId] = false;
    this.toastr.success(
      this.translate.instant('other.menu_admission.bank_account.form.deleted'),
      code.success.success,
    );
    this.setPage(this.currentPage);
    this.ref.markForCheck();
  }
}
