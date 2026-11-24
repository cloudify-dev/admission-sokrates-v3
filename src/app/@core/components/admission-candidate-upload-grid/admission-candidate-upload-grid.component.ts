import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  Optional,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { NbToastrService } from '@nebular/theme';
import * as moment from 'moment';
import Swal from 'sweetalert2';
import { AdmissionService } from '../../api/admission.service';
import { GeneralService } from '../../api/general.service';
import { fillSeries } from '../../utils/revo-grid/fill-series';
import {
  allowRevoGridFilterInputTyping,
  dateCellTemplate,
  hasCellValue,
  isIsoDate,
} from '../../utils/revo-grid/revo-grid';
import { createSelectColumnType, registerRevoGrid } from '../../utils/revo-grid/revogrid-loader';

type TabKey = 'candidates' | 'parents';
type CellKind = 'text' | 'date' | 'select';

interface SelectSpec {
  options: any[];
  labelKey: string;
  valueKey: string;
  /** Extra option fields (or arrays of aliases) a pasted value may match. */
  matchKeys: string[];
  /** The value is an id: Luckysheet sends `+id` (columnsWillLookupById). */
  numericValue?: boolean;
}

/**
 * One field of the Luckysheet upload (luckysheet/src/sokrates/models/modelCandidate{Student,Parent}.js).
 * `field` is the payload key, `label` the Luckysheet header.
 */
interface FieldSpec {
  field: string;
  label: string;
  kind: CellKind;
  size: number;
  required?: boolean;
  maxLength?: number;
  select?: string;
}

interface GridIssue {
  tab: TabKey;
  row: number | null;
  column: string | null;
  message: string;
  rowId?: number;
  prop?: string;
}

interface PasteResult {
  value: any;
  issue?: string;
}

interface UploadParams {
  tenant_uuid: string;
  school_location_id: any;
  school_level_id: any;
  batch_id: any;
  batch_name: any;
  permission_admission_admin_registration: boolean;
}

const TABS: { key: TabKey; name: string }[] = [
  { key: 'candidates', name: 'Candidates' },
  { key: 'parents', name: 'Parents' },
];

// Lists from luckysheet/src/sokrates/models/modelCandidateStudent.js and modelCandidateParent.js.
const TRANSPORT_DATA = [
  'On Foot',
  'Motocycle',
  'Private Car',
  'Bicycle',
  'Public Transportation (Angkot, Bus)',
  'Train',
  'Ojek',
  'Other',
];
const CHILD_STATUS_DATA = ['Biological Child', 'Foster Child', 'Step Child'];
const LIVING_WITH_DATA = ['Father', 'Mother', 'Both Parents', 'Guardian', 'Dormitory', 'Boarding House'];
const PARENT_EDUCATION_DATA = ['None', 'SD', 'SMP', 'SMA', 'D3', 'D4/S1', 'S2', 'S3'];
const PARENT_SALARY_DATA = [
  '< Rp. 1.000.000',
  'Rp. 1.000.000 - Rp. 3.000.000',
  'Rp. 3.000.000 - Rp. 5.000.000',
  '> Rp. 5.000.000',
];
const GENDER_OPTIONS = [
  { label: 'Laki-laki', value: 'Laki-laki', aliases: ['l', 'laki', 'laki laki', 'm', 'male', 'pria'] },
  { label: 'Perempuan', value: 'Perempuan', aliases: ['p', 'f', 'female', 'wanita'] },
];
const KIP_RECEIVER_OPTIONS = [
  { label: 'true', value: 'true', aliases: ['ya', 'yes', 'y', '1'] },
  { label: 'false', value: 'false', aliases: ['tidak', 'no', 'n', '0'] },
];
/** candidate-new.js: masterGender. */
const GENDER_CODE: Record<string, string> = { 'Laki-laki': 'M', Perempuan: 'F' };
/** candidate-new.js: columns that get a leading 0 when they hold digits only. */
const LEADING_ZERO_FIELDS = ['cellular_number', 'phone_number'];

/** Candidate sheet, same columns and order as the Luckysheet "Candidate" sheet. */
const CANDIDATE_FIELDS: FieldSpec[] = [
  { field: 'candidate_name', label: 'Nama Lengkap Siswa', kind: 'text', size: 220, required: true, maxLength: 255 },
  { field: 'enroll_year_level_id', label: 'Tingkat Sekolah', kind: 'select', size: 170, required: true, select: 'yearLevels' },
  { field: 'origin_school', label: 'Sekolah Asal', kind: 'text', size: 200, required: true, maxLength: 1000 },
  { field: 'gender', label: 'Jenis Kelamin', kind: 'select', size: 140, required: true, select: 'gender' },
  { field: 'place_of_birth', label: 'Tempat Lahir', kind: 'text', size: 160, required: true, maxLength: 100 },
  { field: 'date_of_birth', label: 'Tanggal Lahir', kind: 'date', size: 160, required: true },
  { field: 'religion_id', label: 'Agama', kind: 'select', size: 140, required: true, select: 'religions' },
  { field: 'address', label: 'Alamat Lengkap', kind: 'text', size: 240, required: true, maxLength: 1000 },
  { field: 'birth_certification_number', label: 'Nomor Registrasi Akta Lahir', kind: 'text', size: 200, maxLength: 100 },
  { field: 'nationality_id', label: 'Kewarganegaraan', kind: 'select', size: 170, select: 'nationalities' },
  { field: 'identification_number', label: 'Nomor Induk Kependudukan', kind: 'text', size: 200, maxLength: 100 },
  { field: 'passport_number', label: 'Nomor Paspor', kind: 'text', size: 150 },
  { field: 'passport_expiry_date', label: 'Tanggal Berakhir Paspor', kind: 'date', size: 190 },
  { field: 'living_with', label: 'Tinggal Bersama dengan', kind: 'select', size: 190, select: 'livingWith' },
  { field: 'child_status', label: 'Status Anak', kind: 'select', size: 160, select: 'childStatus' },
  { field: 'transport_to_school', label: 'Transportasi Ke Sekolah', kind: 'select', size: 220, select: 'transport' },
  { field: 'distance_to_school', label: 'Jarak Ke Sekolah', kind: 'text', size: 150 },
  { field: 'kip_receiver', label: 'Penerima Kartu Indonesia Pintar', kind: 'select', size: 230, select: 'kipReceiver' },
  { field: 'kip_number', label: 'Nomor Kartu Indonesia Pintar', kind: 'text', size: 210 },
  { field: 'kip_holder_name', label: 'Nama Pemegang Kartu Indonesia Pintar', kind: 'text', size: 260, maxLength: 1000 },
  { field: 'phone_number', label: 'Nomor Handphone', kind: 'text', size: 160, maxLength: 20 },
  { field: 'cellular_number', label: 'Nomor Telepon', kind: 'text', size: 160, maxLength: 20 },
  { field: 'neighbourhood_number', label: 'Nomor Rukun Tetangga', kind: 'text', size: 180 },
  { field: 'hamlet_number', label: 'Nomor Rukun Warga', kind: 'text', size: 170 },
  { field: 'urban_village', label: 'Kelurahan', kind: 'text', size: 150 },
  { field: 'sub_district', label: 'Kecamatan', kind: 'text', size: 150 },
  { field: 'postal_code', label: 'Kode Pos', kind: 'text', size: 120 },
];

/**
 * Parent sheet fields (Luckysheet "Parent" sheet without Nama Lengkap Siswa, Orangtua and Jenis Kelamin:
 * those come from the candidate row and the parent side). Shown father/mother side by side, like the
 * SIS v1 student upload.
 */
const PARENT_FIELDS: FieldSpec[] = [
  { field: 'parent_name', label: 'Nama', kind: 'text', size: 200, required: true, maxLength: 255 },
  { field: 'cellular_number', label: 'Nomor Telepon', kind: 'text', size: 170, required: true, maxLength: 20 },
  { field: 'address', label: 'Alamat Lengkap', kind: 'text', size: 240, maxLength: 1000 },
  { field: 'religion_id', label: 'Agama', kind: 'select', size: 150, select: 'religions' },
  { field: 'place_of_birth', label: 'Tempat Lahir', kind: 'text', size: 160, maxLength: 100 },
  { field: 'date_of_birth', label: 'Tanggal Lahir', kind: 'date', size: 170 },
  { field: 'nationality_id', label: 'Kewarganegaraan', kind: 'select', size: 180, select: 'nationalities' },
  { field: 'identification_number', label: 'Nomor Induk Kependudukan', kind: 'text', size: 220, maxLength: 100 },
  { field: 'passport_number', label: 'Nomor Passport', kind: 'text', size: 170, maxLength: 100 },
  { field: 'passport_expiry_date', label: 'Tanggal Habis Masa Berlaku Passport', kind: 'date', size: 260 },
  { field: 'education', label: 'Pendidikan Terakhir', kind: 'select', size: 190, select: 'education' },
  { field: 'urban_village', label: 'Kelurahan', kind: 'text', size: 150 },
  { field: 'sub_district', label: 'Kecamatan', kind: 'text', size: 150 },
  { field: 'postal_code', label: 'Kode Pos', kind: 'text', size: 130 },
  { field: 'employment_company', label: 'Perusahaan', kind: 'text', size: 170 },
  { field: 'job_title', label: 'Pekerjaan', kind: 'text', size: 160 },
  { field: 'salary_range', label: 'Kisaran Gaji', kind: 'select', size: 230, select: 'salary' },
];

/** The two parents Luckysheet creates for every candidate, in this order (the API pairs them by position). */
const PARENTS = [
  { key: 'father', parentType: 'Father', gender: 'Laki-laki', suffix: 'Ayah' },
  { key: 'mother', parentType: 'Mother', gender: 'Perempuan', suffix: 'Ibu' },
];

const DATE_FORMATS = [
  'YYYY-MM-DD',
  'YYYY/MM/DD',
  'DD/MM/YYYY',
  'D/M/YYYY',
  'DD-MM-YYYY',
  'D-M-YYYY',
  'DD.MM.YYYY',
  'D MMMM YYYY',
  'D MMM YYYY',
  'DD MMMM YYYY',
  'DD MMM YYYY',
  'MMMM D, YYYY',
  'MMM D, YYYY',
];

const FULL_PREFIX = /^\[FULL\]\s*-?\s*/;
const MAX_LISTED_ISSUES = 50;

@Component({
  selector: 'skr-admission-candidate-upload-grid',
  templateUrl: './admission-candidate-upload-grid.component.html',
  styleUrls: ['./admission-candidate-upload-grid.component.scss'],
})
export class AdmissionCandidateUploadGridComponent implements OnInit, OnChanges, OnDestroy {
  heading = 'Upload External Candidates';
  /** Same values the Luckysheet upload received in its URL (admission-candidate-upload-external). */
  @Input() uploadParams: UploadParams;
  /**
   * Shown inside the parameter picker's modal (admission-candidate-upload-external) instead of its own
   * modal: no header, and closing/saving is reported through the outputs.
   */
  @Input() embedded = false;
  @Output() saved = new EventEmitter<boolean>();
  @Output() closed = new EventEmitter<void>();

  readonly tabs = TABS;
  readonly maxListedIssues = MAX_LISTED_ISSUES;

  loading: any = {};
  subscription: any = {};
  ready = false;
  activeTab: TabKey = 'candidates';

  /**
   * One row per candidate, holding the candidate and both parents. Both tabs show the same rows,
   * so a candidate and its parents can never get out of step.
   */
  rows: any[] = [];
  columnsByTab: Record<TabKey, any[]> = { candidates: [], parents: [] };

  /** Dropdown data, by the `select` name used in the field specs. */
  selects: Record<string, SelectSpec> = {};
  yearLevels: any[] = [];
  religions: any[] = [];
  nationalities: any[] = [];

  issues: GridIssue[] = [];
  issueCountByTab: Record<TabKey, number> = { candidates: 0, parents: 0 };
  showIssueList = true;
  /** Nothing is validated on screen until the first Save. */
  saveAttempted = false;

  columnTypes: any;
  clipboardConfig = { rangeFill: true };

  private nextRowId = 1;
  private invalidCells = new Map<string, string>();
  private handledPasteEvents = new WeakSet<Event>();
  private gridElement: any = null;
  private pasteListener = (event: any) => this.onBeforePasteApply(event);
  private copyListener = (event: any) => this.onRangeCopy(event);
  private rangeEditListener = (event: any) => this.onBeforeRangeEdit(event);

  @ViewChild('candidateGrid', { read: ElementRef })
  set gridRef(ref: ElementRef<HTMLElement> | undefined) {
    const element = ref ? ref.nativeElement : null;
    if (element === this.gridElement) {
      return;
    }
    this.detachGridListeners();
    this.gridElement = element;
    if (this.gridElement) {
      this.gridElement.addEventListener('beforepasteapply', this.pasteListener);
      this.gridElement.addEventListener('clipboardrangecopy', this.copyListener);
      this.gridElement.addEventListener('beforerangeedit', this.rangeEditListener);
    }
  }

  constructor(
    @Optional() public activeModal: NgbActiveModal,
    private toastr: NbToastrService,
    private admissionService: AdmissionService,
    private generalService: GeneralService,
  ) {
    registerRevoGrid();
    this.columnTypes = { select: createSelectColumnType() };
  }

  onGridKeydown = allowRevoGridFilterInputTyping;

  ngOnInit(): void {
    this.rows = [this.createRow()];
    // Start the requests first so their loading flags are set before the columns are built;
    // otherwise `ready` is true on the first render and the grid flashes before the loading state.
    this.getYearLevels();
    this.getReligions();
    this.getNationalities();
    this.buildColumns();
  }

  /** New parameters (another batch or school): reload the year levels; typed rows are kept. */
  ngOnChanges(changes: SimpleChanges): void {
    const change = changes.uploadParams;
    if (!change || change.firstChange || !this.uploadParams) {
      return;
    }
    if (this.subscription.yearLevels) {
      this.subscription.yearLevels.unsubscribe();
    }
    this.yearLevels = [];
    this.getYearLevels();
    this.buildColumns();
  }

  ngOnDestroy(): void {
    this.detachGridListeners();
    Object.keys(this.subscription).forEach((key) => {
      if (this.subscription[key]) {
        this.subscription[key].unsubscribe();
      }
    });
  }

  // ---------------------------------------------------------------------------
  // Rows and tabs
  // ---------------------------------------------------------------------------

  get activeColumns(): any[] {
    return this.columnsByTab[this.activeTab];
  }

  get isLoadingMaster(): boolean {
    return !!(this.loading.yearLevels || this.loading.religions || this.loading.nationalities);
  }

  selectTab(tab: TabKey): void {
    this.activeTab = tab;
  }

  onAddRow(): void {
    this.rows = [...this.rows, this.createRow()];
    this.validate();
  }

  onRemoveRow(row: any): void {
    this.rows = this.rows.filter((currentRow) => currentRow !== row);
    if (!this.rows.length) {
      this.rows = [this.createRow()];
    }
    this.validate();
  }

  onClose(): void {
    if (this.loading.save) {
      return;
    }
    if (this.embedded || !this.activeModal) {
      this.closed.emit();
      return;
    }
    this.activeModal.dismiss();
  }

  private createRow(): any {
    const row: any = { __rowId: this.nextRowId++ };
    CANDIDATE_FIELDS.forEach((spec) => (row[spec.field] = null));
    PARENTS.forEach((parent) => PARENT_FIELDS.forEach((spec) => (row[this.parentProp(parent.key, spec.field)] = null)));
    return row;
  }

  private parentProp(parentKey: string, field: string): string {
    return `${parentKey}_${field}`;
  }

  /** Rows with no value in any column (either tab) are ignored, like empty rows in Luckysheet. */
  private isEmptyRow(row: any): boolean {
    return this.allDataColumns().every((column) => !hasCellValue(row[column.prop]));
  }

  private filledRows(): { row: any; index: number }[] {
    return this.rows.map((row, index) => ({ row, index })).filter(({ row }) => !this.isEmptyRow(row));
  }

  // ---------------------------------------------------------------------------
  // Columns
  // ---------------------------------------------------------------------------

  private buildColumns(): void {
    this.selects = this.buildSelects();
    this.columnsByTab = {
      candidates: [
        this.actionsColumn(),
        ...CANDIDATE_FIELDS.map((spec) => this.column(spec.field, spec.label, spec, 'candidates')),
      ],
      parents: [
        this.actionsColumn(),
        this.candidateNameColumn(),
        // Father and mother side by side for every field (SIS v1 upload student data layout).
        ...this.flatten(
          PARENT_FIELDS.map((spec) =>
            PARENTS.map((parent) =>
              this.column(this.parentProp(parent.key, spec.field), this.parentLabel(spec, parent), spec, 'parents', parent.key),
            ),
          ),
        ),
      ],
    };
    this.ready = !this.isLoadingMaster;
    this.validate();
  }

  private buildSelects(): Record<string, SelectSpec> {
    const list = (values: string[]) => values.map((value) => ({ label: value, value }));
    return {
      yearLevels: { options: this.yearLevels, labelKey: 'description', valueKey: 'year_level_id', matchKeys: ['plain_name'], numericValue: true },
      religions: { options: this.religions, labelKey: 'religion_name', valueKey: 'religion_id', matchKeys: [], numericValue: true },
      nationalities: {
        options: this.nationalities,
        labelKey: 'display_name',
        valueKey: 'nationality_id',
        matchKeys: ['nationality_name'],
        numericValue: true,
      },
      gender: { options: GENDER_OPTIONS, labelKey: 'label', valueKey: 'value', matchKeys: ['aliases'] },
      kipReceiver: { options: KIP_RECEIVER_OPTIONS, labelKey: 'label', valueKey: 'value', matchKeys: ['aliases'] },
      livingWith: { options: list(LIVING_WITH_DATA), labelKey: 'label', valueKey: 'value', matchKeys: [] },
      childStatus: { options: list(CHILD_STATUS_DATA), labelKey: 'label', valueKey: 'value', matchKeys: [] },
      transport: { options: list(TRANSPORT_DATA), labelKey: 'label', valueKey: 'value', matchKeys: [] },
      education: { options: list(PARENT_EDUCATION_DATA), labelKey: 'label', valueKey: 'value', matchKeys: [] },
      salary: { options: list(PARENT_SALARY_DATA), labelKey: 'label', valueKey: 'value', matchKeys: [] },
    };
  }

  private parentLabel(spec: FieldSpec, parent: { suffix: string }): string {
    return spec.field === 'parent_name' ? `Nama ${parent.suffix}` : `${spec.label} (${parent.suffix})`;
  }

  private column(prop: string, label: string, spec: FieldSpec, tab: TabKey, parentKey?: string): any {
    const select = spec.select ? this.selects[spec.select] : undefined;
    const column: any = {
      prop,
      name: spec.required ? `${label} *` : label,
      label,
      size: spec.size,
      kind: spec.kind,
      required: !!spec.required,
      maxLength: spec.maxLength,
      field: spec.field,
      tab,
      parentKey,
      filter: 'string',
      cellProperties: (schema: any) => this.cellProperties(schema),
    };
    if (spec.kind === 'date') {
      column.cellTemplate = dateCellTemplate(prop, () => this.revalidate());
    }
    if (select) {
      Object.assign(column, {
        columnType: 'select',
        labelKey: select.labelKey,
        valueKey: select.valueKey,
        source: select.options,
        select,
      });
    }
    if (parentKey && spec.field === 'address') {
      // Like Luckysheet, the parent address defaults to the candidate's address.
      column.cellTemplate = (h: any, props: any) => {
        const own = props.model[prop];
        if (hasCellValue(own)) {
          return h('span', null, String(own));
        }
        const fallback = props.model.address;
        return hasCellValue(fallback) ? h('span', { class: 'revo-default-value' }, String(fallback)) : '';
      };
    }
    return column;
  }

  /** Read-only on the Parents tab: the name comes from the Candidates tab. */
  private candidateNameColumn(): any {
    return {
      prop: 'candidate_name',
      name: 'Nama Lengkap Siswa',
      label: 'Nama Lengkap Siswa',
      size: 220,
      kind: 'text',
      readonly: true,
      tab: 'parents',
      pin: 'colPinStart',
      filter: 'string',
      cellProperties: () => ({ class: { 'cell-readonly': true } }),
    };
  }

  private actionsColumn(): any {
    return {
      prop: 'actions',
      name: '',
      size: 60,
      sortable: false,
      readonly: true,
      pin: 'colPinStart',
      cellTemplate: (h: any, props: any) =>
        h(
          'span',
          {
            class: 'revo-remove-row-btn',
            title: 'Remove row',
            onMouseDown: (event: MouseEvent) => event.stopPropagation(),
            onClick: (event: MouseEvent) => {
              event.stopPropagation();
              this.onRemoveRow(props.model);
            },
          },
          'X',
        ),
    };
  }

  /** Data columns of a tab in on-screen order: pinned columns first, then the rest. */
  private dataColumns(tab: TabKey): any[] {
    const columns = this.columnsByTab[tab].filter((column) => column.prop !== 'actions');
    return [...columns.filter((column) => column.pin === 'colPinStart'), ...columns.filter((column) => !column.pin)];
  }

  /** Every editable column of both tabs. */
  private allDataColumns(): any[] {
    return [...this.dataColumns('candidates'), ...this.dataColumns('parents')].filter((column) => !column.readonly);
  }

  private viewportColumns(tab: TabKey, colType: string): any[] {
    return this.columnsByTab[tab].filter((column) =>
      colType === 'colPinStart' ? column.pin === 'colPinStart' : colType === 'colPinEnd' ? column.pin === 'colPinEnd' : !column.pin,
    );
  }

  private cellProperties(schema: any): any {
    const rowId = schema && schema.model ? schema.model.__rowId : undefined;
    const message = rowId ? this.invalidCells.get(`${rowId}:${schema.prop}`) : undefined;
    return message ? { class: { 'cell-invalid': true }, title: message } : {};
  }

  private flatten<T>(lists: T[][]): T[] {
    return lists.reduce((all, list) => all.concat(list), [] as T[]);
  }

  // ---------------------------------------------------------------------------
  // Clipboard (multi-column paste across pinned + regular columns, Excel and grid)
  // ---------------------------------------------------------------------------

  private onBeforePasteApply(event: CustomEvent<{ parsed: string[][]; event: ClipboardEvent }>): void {
    const grid = this.gridElement;
    const detail = event.detail || ({} as any);
    if (!grid || (detail.event && this.handledPasteEvents.has(detail.event))) {
      event.preventDefault();
      return;
    }
    // While a cell editor is open the paste belongs to that input.
    if (grid.querySelector('revogr-edit')) {
      return;
    }

    event.preventDefault();
    if (detail.event) {
      detail.event.preventDefault();
      this.handledPasteEvents.add(detail.event);
    }
    this.applyPaste(this.trimClipboard(detail.parsed || []));
  }

  private async applyPaste(data: string[][]): Promise<void> {
    const grid = this.gridElement;
    if (!grid || !data.length) {
      return;
    }
    const focused = await grid.getFocused();
    if (!focused) {
      return;
    }

    const tab = this.activeTab;
    const columns = this.dataColumns(tab);
    const visible: any[] = await grid.getVisibleSource();
    const range = await grid.getSelectedRange();
    const issues: GridIssue[] = [];
    const newRows: any[] = [];

    const toGlobalColumn = (colType: string, x: number): number => {
      const index = columns.indexOf(this.viewportColumns(tab, colType)[x]);
      return index >= 0 ? index : 0;
    };
    const rowAt = (visibleIndex: number): any => {
      if (visible[visibleIndex]) {
        return visible[visibleIndex];
      }
      const offset = visibleIndex - visible.length;
      while (newRows.length <= offset) {
        newRows.push(this.createRow());
      }
      return newRows[offset];
    };
    const rowNumber = (row: any): number => {
      const index = this.rows.indexOf(row);
      return index >= 0 ? index + 1 : this.rows.length + newRows.indexOf(row) + 1;
    };
    const setCell = (row: any, column: any, raw: string) => {
      // Read-only columns (the candidate name on the Parents tab) keep their value; the pasted
      // column is skipped so the next ones still line up with the clipboard.
      if (column.readonly) {
        return;
      }
      const result = this.parsePastedValue(column, raw);
      row[column.prop] = result.value;
      if (result.issue) {
        issues.push({ tab, row: rowNumber(row), column: column.label, message: result.issue });
      }
    };

    const dataRows = data.length;
    const dataCols = Math.max(...data.map((line) => line.length));
    const isMultiCellRange = range && (range.x !== range.x1 || range.y !== range.y1);
    let skippedColumns = 0;

    // Like Excel: paste starts at the top-left of the selection (or the focused cell). When the
    // selection is a multiple of the copied block, the block is repeated to fill the selection.
    const startRow = isMultiCellRange ? Math.min(range.y, range.y1) : focused.cell.y;
    const startCol = isMultiCellRange
      ? toGlobalColumn(range.colType, Math.min(range.x, range.x1))
      : toGlobalColumn(focused.colType, focused.cell.x);
    let repeatRows = 1;
    let repeatCols = 1;
    if (isMultiCellRange) {
      const rangeRows = Math.abs(range.y1 - range.y) + 1;
      const rangeCols = Math.abs(range.x1 - range.x) + 1;
      if (rangeRows % dataRows === 0 && rangeCols % dataCols === 0) {
        repeatRows = rangeRows / dataRows;
        repeatCols = rangeCols / dataCols;
      }
    }

    for (let r = 0; r < dataRows * repeatRows; r++) {
      const line = data[r % dataRows];
      const row = rowAt(startRow + r);
      for (let c = 0; c < dataCols * repeatCols; c++) {
        const cellText = line[c % dataCols];
        const column = columns[startCol + c];
        if (column) {
          setCell(row, column, cellText === undefined || cellText === null ? '' : cellText);
        } else {
          skippedColumns = Math.max(skippedColumns, startCol + c - columns.length + 1);
        }
      }
    }

    this.rows = [...this.rows, ...newRows];
    this.validate();
    if (!newRows.length && grid.refresh) {
      await grid.refresh('all');
    }

    if (skippedColumns) {
      this.toastr.warning(`${skippedColumns} pasted column(s) did not fit in this sheet and were ignored.`, 'Paste');
    }
    if (issues.length) {
      this.showPasteIssues(issues);
    }
  }

  /**
   * Drag-fill (autofill): RevoGrid only repeats the dragged cells. After it applies, a vertical
   * fill is rewritten as an Excel-like series where possible (1, 2, 3 -> 4, 5, 6; dates by day).
   * Dropdown columns keep the plain copy.
   */
  private onBeforeRangeEdit(
    event: CustomEvent<{ data: Record<string, Record<string, any>>; oldRange?: any; newRange?: any }>,
  ): void {
    const { data, oldRange, newRange } = event.detail || ({} as any);
    if (!data || !oldRange || !newRange) {
      return;
    }
    const sameRange =
      oldRange.x === newRange.x && oldRange.x1 === newRange.x1 && oldRange.y === newRange.y && oldRange.y1 === newRange.y1;
    const isVertical = oldRange.x === newRange.x && oldRange.x1 === newRange.x1;
    if (sameRange || !isVertical) {
      return;
    }

    const props = Array.from(new Set(this.flatten(Object.keys(data).map((key) => Object.keys(data[key] || {})))));
    const tab = this.activeTab;
    // RevoGrid writes its copy synchronously after this event; continue the series right after.
    Promise.resolve().then(() => this.applyFillSeries(tab, props, oldRange, newRange));
  }

  private async applyFillSeries(tab: TabKey, props: string[], oldRange: any, newRange: any): Promise<void> {
    const grid = this.gridElement;
    if (!grid || tab !== this.activeTab) {
      return;
    }
    const visible: any[] = await grid.getVisibleSource();
    const columns = this.dataColumns(tab);
    const sourceRows = visible.slice(oldRange.y, oldRange.y1 + 1);
    const down = newRange.y1 > oldRange.y1;
    const targetIndexes: number[] = [];
    if (down) {
      for (let y = oldRange.y1 + 1; y <= newRange.y1; y++) {
        targetIndexes.push(y);
      }
    } else {
      for (let y = oldRange.y - 1; y >= newRange.y; y--) {
        targetIndexes.push(y);
      }
    }
    if (!targetIndexes.length) {
      return;
    }

    let changed = false;
    props.forEach((prop) => {
      const column = columns.find((item) => item.prop === prop);
      if (!column || column.readonly || !['text', 'date'].includes(column.kind)) {
        return;
      }
      const series = fillSeries(
        sourceRows.map((row) => (row ? row[prop] : undefined)),
        targetIndexes.length,
        down ? 'down' : 'up',
      );
      if (!series) {
        return;
      }
      targetIndexes.forEach((y, i) => {
        if (visible[y]) {
          visible[y][prop] = series[i];
        }
      });
      changed = true;
    });
    if (changed) {
      this.onAfterEdit();
    }
  }

  /** Copy dropdown columns as their labels so the data pastes back cleanly here or in Excel. */
  private onRangeCopy(event: CustomEvent<{ data: any[][]; mapping: Record<string, Record<string, any>> }>): void {
    const detail = event.detail;
    if (!detail || !detail.data || !detail.data.length || !detail.mapping) {
      return;
    }
    const firstRow = Object.keys(detail.mapping)[0];
    const props = firstRow !== undefined ? Object.keys(detail.mapping[firstRow]) : [];
    const columnsByProp = new Map(this.dataColumns(this.activeTab).map((column) => [column.prop, column]));
    detail.data = detail.data.map((line) =>
      line.map((value, index) => {
        const column = columnsByProp.get(props[index]);
        if (!column || !hasCellValue(value)) {
          return value === null || value === undefined ? '' : value;
        }
        if (column.kind === 'select') {
          const label = this.selectLabel(column.select, value);
          return label === undefined ? value : label;
        }
        return value;
      }),
    );
  }

  private trimClipboard(data: string[][]): string[][] {
    const rows = data.map((line) => [...line]);
    while (rows.length > 1 && rows[rows.length - 1].every((cell) => !hasCellValue(cell))) {
      rows.pop();
    }
    return rows;
  }

  private showPasteIssues(issues: GridIssue[]): void {
    const items = issues
      .slice(0, 30)
      .map((issue) => `<li>Row ${issue.row}, column <b>${this.escape(issue.column)}</b>: ${this.escape(issue.message)}</li>`)
      .join('');
    const more = issues.length > 30 ? `<p>…and ${issues.length - 30} more.</p>` : '';
    Swal.fire({
      icon: 'warning',
      title: 'Some pasted values are invalid',
      html:
        `<p>These cells are left empty or highlighted and must be fixed before saving.</p>` +
        `<ul style="text-align:left;max-height:260px;overflow:auto">${items}</ul>${more}`,
      confirmButtonText: 'OK',
    });
  }

  // ---------------------------------------------------------------------------
  // Value parsing
  // ---------------------------------------------------------------------------

  /** Converts pasted text into the stored value. Invalid text is kept as-is and reported. */
  private parsePastedValue(column: any, raw: any): PasteResult {
    const text = raw === null || raw === undefined ? '' : String(raw).trim();
    if (!text) {
      return { value: null };
    }

    switch (column.kind) {
      case 'date': {
        const parsed = this.parseDate(text);
        return parsed ? { value: parsed } : { value: text, issue: `"${text}" is not a valid date` };
      }
      case 'select': {
        const matches = this.matchOptionByText(column.select, text);
        if (matches.length === 1) {
          const full = this.fullYearLevelMessage(column, matches[0]);
          // Luckysheet clears a year level whose batch is full; do the same.
          return full ? { value: null, issue: full } : { value: matches[0] };
        }
        if (matches.length > 1) {
          return { value: text, issue: `"${text}" matches more than one option` };
        }
        return { value: text, issue: `"${text}" does not match the selection list` };
      }
      default:
        return { value: text };
    }
  }

  /** Normalizes values typed through the editors (a typed label instead of a picked option, etc.). */
  private normalizeStoredValue(column: any, value: any): any {
    if (!hasCellValue(value)) {
      return value;
    }
    switch (column.kind) {
      case 'date':
        return isIsoDate(value) ? value : this.parseDate(String(value).trim()) || value;
      case 'select': {
        if (this.optionByValue(column.select, value)) {
          return value;
        }
        const matches = this.matchOptionByText(column.select, String(value).trim());
        return matches.length === 1 ? matches[0] : value;
      }
      default:
        return value;
    }
  }

  /** Returns YYYY-MM-DD. Supports common text formats (day first, as Luckysheet) and Excel serial numbers. */
  private parseDate(text: string): string | null {
    if (/^\d{5}(\.\d+)?$/.test(text)) {
      const serial = Math.floor(Number(text));
      const date = moment.utc('1899-12-30').add(serial, 'days');
      return date.isValid() ? date.format('YYYY-MM-DD') : null;
    }
    const parsed = moment(text, DATE_FORMATS, true);
    return parsed.isValid() ? parsed.format('YYYY-MM-DD') : null;
  }

  private matchOptionByText(select: SelectSpec, text: string): any[] {
    const needle = this.normalizeText(text);
    if (!needle || !select) {
      return [];
    }
    const matchesKey = (option: any, key: string) => {
      const candidate = option ? option[key] : undefined;
      return Array.isArray(candidate)
        ? candidate.some((alias) => this.normalizeText(alias) === needle)
        : this.normalizeText(candidate) === needle;
    };
    const byKey = (key: string) => {
      const values = select.options.filter((option) => matchesKey(option, key)).map((option) => option[select.valueKey]);
      return values.filter((value, index) => values.findIndex((other) => String(other) === String(value)) === index);
    };

    // 1. label, 2. extra keys (aliases, name without [FULL], raw nationality name), 3. raw id.
    const byLabel = byKey(select.labelKey);
    if (byLabel.length) {
      return byLabel;
    }
    for (const key of select.matchKeys) {
      const matches = byKey(key);
      if (matches.length) {
        return matches;
      }
    }
    return byKey(select.valueKey);
  }

  private optionByValue(select: SelectSpec, value: any): any {
    if (!select || !hasCellValue(value)) {
      return undefined;
    }
    return select.options.find((option) => option && String(option[select.valueKey]) === String(value));
  }

  private selectLabel(select: SelectSpec, value: any): any {
    const option = this.optionByValue(select, value);
    return option ? option[select.labelKey] : undefined;
  }

  /** Year levels listed as "[FULL] …" cannot take more candidates in this batch. */
  private fullYearLevelMessage(column: any, value: any): string | null {
    if (column.field !== 'enroll_year_level_id') {
      return null;
    }
    const option = this.optionByValue(column.select, value);
    if (!option || !option.is_full) {
      return null;
    }
    const batchName = this.uploadParams ? this.uploadParams.batch_name : '';
    return `Batch "${batchName}" is full for ${option.plain_name}. Choose another year level.`;
  }

  private normalizeText(value: any): string {
    return value === null || value === undefined ? '' : String(value).trim().replace(/\s+/g, ' ').toLowerCase();
  }

  private escape(value: any): string {
    return String(value === null || value === undefined ? '' : value).replace(
      /[&<>"']/g,
      (char) => `&#${char.charCodeAt(0)};`,
    );
  }

  // ---------------------------------------------------------------------------
  // Validation
  // ---------------------------------------------------------------------------

  onAfterEdit(): void {
    const columns = this.dataColumns(this.activeTab).filter((column) => !column.readonly);
    const fullYearLevels: string[] = [];
    this.rows.forEach((row) =>
      columns.forEach((column) => {
        row[column.prop] = this.normalizeStoredValue(column, row[column.prop]);
        const full = this.fullYearLevelMessage(column, row[column.prop]);
        if (full) {
          // Same as Luckysheet: the year level of a full batch is cleared with a popup.
          row[column.prop] = null;
          fullYearLevels.push(full);
        }
      }),
    );
    this.revalidate();
    if (fullYearLevels.length) {
      Swal.fire({ icon: 'warning', title: 'Batch Full', text: fullYearLevels[0], confirmButtonText: 'OK' });
    }
  }

  /** Validates and repaints the grid so highlighted cells follow the data. */
  revalidate(): void {
    this.validate();
    if (this.gridElement && this.gridElement.refresh) {
      this.gridElement.refresh('all');
    }
  }

  /**
   * Recomputes every issue and the highlighted cells. Nothing is shown until Save is pressed;
   * after that, the issues follow every edit so they disappear as the user fixes them.
   */
  validate(): GridIssue[] {
    const issues: GridIssue[] = [];
    this.invalidCells = new Map();
    if (!this.ready || !this.saveAttempted) {
      this.issues = [];
      this.issueCountByTab = { candidates: 0, parents: 0 };
      return [];
    }

    const columns = this.allDataColumns();
    this.filledRows().forEach(({ row, index }) => {
      columns.forEach((column) => {
        const message = this.cellIssue(column, row[column.prop]);
        if (!message) {
          return;
        }
        issues.push({
          tab: column.tab,
          row: index + 1,
          column: column.label,
          message,
          rowId: row.__rowId,
          prop: column.prop,
        });
        const cellKey = `${row.__rowId}:${column.prop}`;
        const existing = this.invalidCells.get(cellKey);
        this.invalidCells.set(cellKey, existing ? `${existing}\n${message}` : message);
      });
    });

    this.issues = issues;
    this.issueCountByTab = { candidates: 0, parents: 0 };
    issues.forEach((issue) => this.issueCountByTab[issue.tab]++);
    return issues;
  }

  private cellIssue(column: any, value: any): string | null {
    // Same rule as Luckysheet's required check (`!cell.v`).
    if (column.required && !this.textValue(value)) {
      return 'Required';
    }
    if (!hasCellValue(value)) {
      return null;
    }
    if (column.maxLength && String(value).trim().length > column.maxLength) {
      return `Maximum ${column.maxLength} characters`;
    }
    switch (column.kind) {
      case 'date':
        return isIsoDate(value) ? null : `"${value}" is not a valid date`;
      case 'select':
        if (!this.optionByValue(column.select, value)) {
          return `"${value}" does not match the selection list`;
        }
        return this.fullYearLevelMessage(column, value);
      default:
        return null;
    }
  }

  issueLabel(issue: GridIssue): string {
    const tab = TABS.find((item) => item.key === issue.tab);
    const location = issue.row ? `Row ${issue.row}${issue.column ? `, ${issue.column}` : ''}` : '';
    return [tab ? tab.name : '', location].filter(Boolean).join(' · ');
  }

  goToIssue(issue: GridIssue): void {
    this.selectTab(issue.tab);
    if (!issue.rowId || !issue.prop) {
      return;
    }
    // Let Angular hand the tab's columns to the grid before focusing the cell.
    setTimeout(async () => {
      const grid = this.gridElement;
      if (!grid) {
        return;
      }
      const visible: any[] = await grid.getVisibleSource();
      const y = visible.findIndex((row) => row.__rowId === issue.rowId);
      const column = this.columnsByTab[this.activeTab].find((item) => item.prop === issue.prop);
      if (y < 0 || !column) {
        return;
      }
      const colType = column.pin === 'colPinStart' ? 'colPinStart' : 'rgCol';
      const x = this.viewportColumns(this.activeTab, colType).indexOf(column);
      if (grid.scrollToCoordinate) {
        await grid.scrollToCoordinate({ x, y });
      }
      if (grid.setCellsFocus) {
        await grid.setCellsFocus({ x, y }, { x, y }, colType, 'rgRow');
      }
    });
  }

  // ---------------------------------------------------------------------------
  // Save — payload mirrors luckysheet/src/sokrates/candidate-new.js
  // ---------------------------------------------------------------------------

  onSave(): void {
    if (this.loading.save) {
      return;
    }

    this.saveAttempted = true;
    this.onAfterEdit();
    const issues = this.validate();
    if (!issues.length && !this.filledRows().length) {
      this.selectTab('candidates');
      this.toastr.warning('Add at least one candidate before saving.', 'Validation');
      return;
    }
    if (issues.length) {
      this.showIssueList = true;
      this.selectTab(issues[0].tab);
      this.toastr.warning(`Fix the ${issues.length} issue(s) listed above the table before saving.`, 'Validation');
      return;
    }

    const body = this.buildSavePayload();
    this.loading.save = true;
    this.admissionService.candidateExternalUploadMonolith(body).then((request) => {
      if (this.subscription.save) {
        this.subscription.save.unsubscribe();
      }
      this.subscription.save = request.subscribe({
        next: (response: any) => {
          this.loading.save = false;
          const result = response && response.error === 0 ? response.result : null;
          if (!result || !result.status) {
            this.showSaveError((result && result.message) || (response && response.message));
            return;
          }
          this.toastr.success(`[${this.heading}] ${this.filledRows().length} candidate(s) saved.`, 'Success');
          this.saved.emit(true);
          if (!this.embedded && this.activeModal) {
            this.activeModal.close(true);
          }
        },
        error: (error) => {
          this.loading.save = false;
          this.showSaveError(error && error.error ? error.error.message : error && error.message);
        },
      });
    }, (error) => {
      this.loading.save = false;
      this.showSaveError(error && error.message);
    });
  }

  private showSaveError(message?: string): void {
    this.toastr.danger(
      message || 'terjadi kesalahan ketika menyimpan data, mohon hubungi admin sokrates',
      `[${this.heading}] Save failed`,
      { duration: 0 },
    );
  }

  /**
   * Same body as Luckysheet's createCandidatesMonolith({ ...config.params, candidates, parentCandidates }).
   * config.params come from the URL, so ids are strings ("null" when missing), and the permission
   * is `=== 'true'`.
   */
  buildSavePayload(): any {
    const params = this.uploadParams;
    const rows = this.filledRows().map(({ row }) => row);
    const candidates = rows.map((row) => this.candidatePayload(row));
    // The API pairs parents with candidates by position: two per candidate, father then mother.
    const parentCandidates = this.flatten(rows.map((row) => PARENTS.map((parent) => this.parentPayload(row, parent))));

    return {
      tenant_uuid: this.urlParam(params.tenant_uuid),
      batch_id: this.urlParam(params.batch_id),
      batch_name: this.urlParam(params.batch_name),
      school_location_id: this.urlParam(params.school_location_id),
      school_level_id: this.urlParam(params.school_level_id),
      permission_admission_admin_registration: params.permission_admission_admin_registration === true,
      candidates,
      parentCandidates,
    };
  }

  private candidatePayload(row: any): any {
    const candidate: any = {};
    CANDIDATE_FIELDS.forEach((spec) => {
      const value = this.payloadValue(spec, row[spec.field]);
      if (value !== undefined) {
        candidate[spec.field] = value;
      }
    });
    return candidate;
  }

  /** Same keys and order as a Luckysheet "Parent" sheet row. */
  private parentPayload(row: any, parent: { key: string; parentType: string; gender: string }): any {
    const value = (field: string) => {
      const spec = PARENT_FIELDS.find((item) => item.field === field);
      return this.payloadValue(spec, row[this.parentProp(parent.key, field)]);
    };
    // Luckysheet copies the candidate's address into both parent rows; an own address overrides it.
    const address = value('address');
    const candidateValue = (field: string) =>
      this.payloadValue(CANDIDATE_FIELDS.find((item) => item.field === field), row[field]);
    const entries: [string, any][] = [
      ['candidate_name', candidateValue('candidate_name')],
      ['parent_name', value('parent_name')],
      ['parent_type', parent.parentType],
      ['cellular_number', value('cellular_number')],
      ['gender', GENDER_CODE[parent.gender]],
      ['address', address !== undefined ? address : candidateValue('address')],
      ...PARENT_FIELDS.filter((spec) => !['parent_name', 'cellular_number', 'address'].includes(spec.field)).map(
        (spec) => [spec.field, value(spec.field)] as [string, any],
      ),
    ];
    const result: any = {};
    entries.forEach(([key, entryValue]) => {
      if (entryValue !== undefined) {
        result[key] = entryValue;
      }
    });
    return result;
  }

  /**
   * A cell value as candidate-new.js sends it: empty cells are left out, gender becomes M/F,
   * dropdown ids become numbers, dates are YYYY-MM-DD and phone numbers get a leading 0.
   */
  private payloadValue(spec: FieldSpec, raw: any): any {
    const text = this.textValue(raw);
    if (!text) {
      return undefined;
    }
    if (spec.field === 'gender') {
      return GENDER_CODE[text];
    }
    const select = spec.select ? this.selects[spec.select] : undefined;
    if (select && select.numericValue) {
      const id = +text;
      return Number.isNaN(id) ? undefined : id;
    }
    if (LEADING_ZERO_FIELDS.includes(spec.field) && /^\d+$/.test(text) && !text.startsWith('0')) {
      return `0${text}`;
    }
    return text;
  }

  private textValue(value: any): string {
    return hasCellValue(value) ? String(value).trim() : '';
  }

  /** A value as Luckysheet reads it back from its URL (URLSearchParams turns everything into text). */
  private urlParam(value: any): string {
    return String(value);
  }

  // ---------------------------------------------------------------------------
  // Master data — same APIs as the Luckysheet upload
  // ---------------------------------------------------------------------------

  /** serviceAdmission.getAdmissionYearLevel */
  getYearLevels(): void {
    this.loading.yearLevels = true;
    const body = {
      academic_year: null,
      period_id: null,
      is_all_period: false,
      is_multiple_period: false,
      period_ids: [],
      angkatan: null,
      school_location_id: this.urlParam(this.uploadParams.school_location_id),
      school_level_id: this.urlParam(this.uploadParams.school_level_id),
      group_by_pathway: true,
      batch_id: this.urlParam(this.uploadParams.batch_id),
    };
    this.subscription.yearLevels = this.admissionService.getFilteredYearLevels(body).subscribe(
      (response: any) => {
        this.loading.yearLevels = false;
        if (response && response.status) {
          this.yearLevels = (response.data || []).map((item: any) => {
            const description = String(item.description === null || item.description === undefined ? '' : item.description);
            return {
              ...item,
              description,
              is_full: description.startsWith('[FULL]'),
              plain_name: description.replace(FULL_PREFIX, '').trim(),
            };
          });
        } else {
          this.showInvalidResponse(response);
        }
        this.buildColumns();
      },
      (error) => this.showConnectionError('yearLevels', error),
    );
  }

  /** serviceGeneral.getReligions */
  getReligions(): void {
    this.loading.religions = true;
    this.subscription.religions = this.generalService.getReligions().subscribe(
      (response: any) => {
        this.loading.religions = false;
        if (response && response.status) {
          this.religions = response.data || [];
        } else {
          this.showInvalidResponse(response);
        }
        this.buildColumns();
      },
      (error) => this.showConnectionError('religions', error),
    );
  }

  /**
   * serviceGeneral.getNationalities. Shown like the Luckysheet dropdown (symbols removed,
   * INDONESIAN first); the id is looked up by the option itself, and the raw name also matches.
   */
  getNationalities(): void {
    this.loading.nationalities = true;
    this.subscription.nationalities = this.generalService.getNationalities().subscribe(
      (response: any) => {
        this.loading.nationalities = false;
        if (response && response.status) {
          const options = (response.data || []).map((item: any) => ({
            ...item,
            display_name: String(item.nationality_name || '')
              .replace(/[^a-zA-Z0-9\s]/g, '')
              .replace(/^./, (match) => match.toUpperCase()),
          }));
          const indonesian = options.findIndex((item) => item.display_name === 'INDONESIAN');
          if (indonesian > -1) {
            options.unshift(options.splice(indonesian, 1)[0]);
          }
          this.nationalities = options;
        } else {
          this.showInvalidResponse(response);
        }
        this.buildColumns();
      },
      (error) => this.showConnectionError('nationalities', error),
    );
  }

  private showInvalidResponse(response: any): void {
    this.toastr.danger(`[${this.heading}] ${(response && response.message) || 'Invalid response'}`, 'Invalid Response');
  }

  private showConnectionError(key: string, error?: any): void {
    this.loading[key] = false;
    const message = error && error.error && error.error.message ? error.error.message : error && error.message;
    this.toastr.danger(`[${this.heading}] ${message || 'Cannot access server endpoint!'}`, 'Connection Error');
    this.buildColumns();
  }

  private detachGridListeners(): void {
    if (!this.gridElement) {
      return;
    }
    this.gridElement.removeEventListener('beforepasteapply', this.pasteListener);
    this.gridElement.removeEventListener('clipboardrangecopy', this.copyListener);
    this.gridElement.removeEventListener('beforerangeedit', this.rangeEditListener);
  }
}
