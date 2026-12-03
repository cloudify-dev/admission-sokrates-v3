/** Local-only fixture data for dummy login sessions. */

const TENANT = '00000000-0000-0000-0000-000000000001';
/** Rows for every paginated list — enough to exercise multi-page UI. */
export const DUMMY_LIST_COUNT = 200;
/** Max visible string length for table columns. */
const COL_MAX = 20;
const LS_PREFIX = 'skr.dummy.';

function times<T>(n: number, fn: (i: number) => T): T[] {
  return Array.from({ length: n }, (_, i) => fn(i + 1));
}

/** Truncate display strings so table cells stay ≤ 20 chars. */
function clip(value: string | number | null | undefined, max = COL_MAX): string {
  const s = value == null ? '' : String(value);
  return s.length <= max ? s : s.slice(0, max);
}

function readLs<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(LS_PREFIX + key);
    if (raw == null || raw === '') {
      return fallback;
    }
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeLs<T>(key: string, value: T): void {
  try {
    localStorage.setItem(LS_PREFIX + key, JSON.stringify(value));
  } catch {
    // ignore quota / private mode
  }
}

function removeLs(key: string): void {
  try {
    localStorage.removeItem(LS_PREFIX + key);
  } catch {
    // ignore
  }
}


export const DUMMY_ACADEMIC_YEARS = times(10, (i) => {
  const start = 2016 + i;
  return {
    academic_year_id: i,
    academic_year_val: `${start}/${start + 1}`,
    academic_year: `${start}/${start + 1}`,
    is_current: i === 10,
  };
});

/**
 * Sample building footprints (Kebon Jeruk / West Jakarta area) —
 * green “kotakan gedung” for dashboard OSM fit-to-object demo.
 * Rings are [lat, lng] closed polygons roughly matching rooftops.
 */
const DUMMY_SCHOOL_BUILDINGS: Array<{
  lat: number;
  lng: number;
  polygon: Array<[number, number]>;
}> = [
  {
    // SMP area near Jl. Kebon Jeruk Raya / Anggrek
    lat: -6.19135,
    lng: 106.76955,
    polygon: [
      [-6.19118, 106.76935],
      [-6.19118, 106.76978],
      [-6.19155, 106.76978],
      [-6.19155, 106.76935],
      [-6.19118, 106.76935],
    ],
  },
  {
    lat: -6.19085,
    lng: 106.77015,
    polygon: [
      [-6.19072, 106.76995],
      [-6.19072, 106.77038],
      [-6.19102, 106.77038],
      [-6.19102, 106.76995],
      [-6.19072, 106.76995],
    ],
  },
  {
    lat: -6.19195,
    lng: 106.7691,
    polygon: [
      [-6.19178, 106.7689],
      [-6.19178, 106.76935],
      [-6.19215, 106.76935],
      [-6.19215, 106.7689],
      [-6.19178, 106.7689],
    ],
  },
  {
    lat: -6.1904,
    lng: 106.7694,
    polygon: [
      [-6.19025, 106.7692],
      [-6.19025, 106.7696],
      [-6.19055, 106.7696],
      [-6.19055, 106.7692],
      [-6.19025, 106.7692],
    ],
  },
  {
    lat: -6.1924,
    lng: 106.7702,
    polygon: [
      [-6.19225, 106.77],
      [-6.19225, 106.77045],
      [-6.19258, 106.77045],
      [-6.19258, 106.77],
      [-6.19225, 106.77],
    ],
  },
  {
    lat: -6.1911,
    lng: 106.7686,
    polygon: [
      [-6.19095, 106.7684],
      [-6.19095, 106.76885],
      [-6.19128, 106.76885],
      [-6.19128, 106.7684],
      [-6.19095, 106.7684],
    ],
  },
  {
    lat: -6.1928,
    lng: 106.7695,
    polygon: [
      [-6.19265, 106.7693],
      [-6.19265, 106.76975],
      [-6.19298, 106.76975],
      [-6.19298, 106.7693],
      [-6.19265, 106.7693],
    ],
  },
  {
    lat: -6.1902,
    lng: 106.7705,
    polygon: [
      [-6.19005, 106.7703],
      [-6.19005, 106.77075],
      [-6.19038, 106.77075],
      [-6.19038, 106.7703],
      [-6.19005, 106.7703],
    ],
  },
  {
    lat: -6.1917,
    lng: 106.7706,
    polygon: [
      [-6.19155, 106.7704],
      [-6.19155, 106.77085],
      [-6.19188, 106.77085],
      [-6.19188, 106.7704],
      [-6.19155, 106.7704],
    ],
  },
  {
    lat: -6.1899,
    lng: 106.7689,
    polygon: [
      [-6.18975, 106.7687],
      [-6.18975, 106.76915],
      [-6.19008, 106.76915],
      [-6.19008, 106.7687],
      [-6.18975, 106.7687],
    ],
  },
];

/** Keep lookup/filter options small; list tables use modulo over these. */
export const DUMMY_SCHOOL_LOCATIONS = times(10, (i) => {
  const building = DUMMY_SCHOOL_BUILDINGS[(i - 1) % DUMMY_SCHOOL_BUILDINGS.length];
  return {
    school_location_id: i,
    school_level_id: ((i - 1) % 3) + 1,
    school_name: clip(`School ${i}`),
    school_short_name: clip(`Camp ${i}-${['SD', 'SMP', 'SMA'][(i - 1) % 3]}`),
    school_level_name: ['SD', 'SMP', 'SMA'][(i - 1) % 3],
    school_location_name: clip(`Campus ${i}`),
    latitude: building.lat,
    longitude: building.lng,
    /** Building footprint ring [lat, lng][] for OSM polygon + fitBounds. */
    building_polygon: building.polygon,
  };
});

export const DUMMY_BATCH_STEPS = [
  'Registration',
  'Registration Payment',
  'Test Schedule',
  'Test Result',
  'Store',
  'Final Payment',
];

/**
 * Bank / e-wallet codes for CekRek inquiry
 * (https://cekrekening-api.belibayar.online — slug `account_bank`).
 */
export interface DummyBank {
  bank_code: string;
  bank_name: string;
}

export const DUMMY_BANKS: DummyBank[] = [
  { bank_code: 'bca', bank_name: 'BCA' },
  { bank_code: 'mandiri', bank_name: 'Mandiri' },
  { bank_code: 'bni', bank_name: 'BNI' },
  { bank_code: 'bri', bank_name: 'BRI' },
  { bank_code: 'bsm', bank_name: 'BSI (Bank Syariah Indonesia)' },
  { bank_code: 'bca_syr', bank_name: 'BCA Syariah' },
  { bank_code: 'btn', bank_name: 'BTN' },
  { bank_code: 'cimb', bank_name: 'CIMB Niaga' },
  { bank_code: 'danamon', bank_name: 'Danamon' },
  { bank_code: 'permata', bank_name: 'Permata' },
  { bank_code: 'bii', bank_name: 'Maybank Indonesia' },
  { bank_code: 'panin', bank_name: 'Panin Bank' },
  { bank_code: 'uob', bank_name: 'TMRW / UOB' },
  { bank_code: 'ocbc', bank_name: 'OCBC NISP' },
  { bank_code: 'citibank', bank_name: 'Citibank' },
  { bank_code: 'muamalat', bank_name: 'Muamalat' },
  { bank_code: 'btpn', bank_name: 'BTPN / Jenius' },
  { bank_code: 'artos', bank_name: 'Bank Jago' },
  { bank_code: 'royal', bank_name: 'blu by BCA Digital' },
  { bank_code: 'nationalnobu', bank_name: 'Nobu Bank' },
  { bank_code: 'kesejahteraan_ekonomi', bank_name: 'Seabank' },
  { bank_code: 'hana', bank_name: 'LINE Bank / KEB Hana' },
  { bank_code: 'dbs', bank_name: 'DBS Indonesia' },
  { bank_code: 'mega', bank_name: 'Bank Mega' },
  { bank_code: 'mega_syr', bank_name: 'Bank Mega Syariah' },
  { bank_code: 'sinarmas', bank_name: 'Bank Sinarmas' },
  { bank_code: 'bjb', bank_name: 'BJB' },
  { bank_code: 'dki', bank_name: 'Bank DKI' },
  { bank_code: 'jawa_tengah', bank_name: 'Bank Jateng' },
  { bank_code: 'jawa_timur', bank_name: 'Bank Jatim' },
  { bank_code: 'bali', bank_name: 'BPD Bali' },
  { bank_code: 'commonwealth', bank_name: 'Commonwealth Bank' },
  { bank_code: 'aceh', bank_name: 'Bank Aceh Syariah' },
  { bank_code: 'ovo', bank_name: 'OVO' },
  { bank_code: 'dana', bank_name: 'DANA' },
  { bank_code: 'linkaja', bank_name: 'LinkAja' },
  { bank_code: 'gopay', bank_name: 'GoPay' },
  { bank_code: 'shopeepay', bank_name: 'ShopeePay' },
];

/** Mutable bank-account store for local Bank Account menu (manual transfer destination). */
export interface DummyBankAccount {
  bank_account_id: number;
  bank_code: string;
  bank_name: string;
  account_number: string;
  account_holder_name: string;
  /** foundation = all schools; schools = selected locations only */
  scope_type: 'foundation' | 'schools';
  school_location_ids: number[];
  school_location_names: string[];
  is_active: boolean;
  notes: string;
}

const BANK_ACCOUNTS_LS_KEY = 'bank_accounts';
let bankAccountSeq = 3;
let bankAccountStore: DummyBankAccount[] | null = null;

export const DUMMY_BANK_ACCOUNTS_DEFAULT: DummyBankAccount[] = [
  {
    bank_account_id: 1,
    bank_code: 'bca',
    bank_name: 'BCA',
    account_number: '1234567890',
    account_holder_name: clip('Yayasan Sokrates'),
    scope_type: 'foundation',
    school_location_ids: [],
    school_location_names: [],
    is_active: true,
    notes: clip('Rekening yayasan'),
  },
  {
    bank_account_id: 2,
    bank_code: 'mandiri',
    bank_name: 'Mandiri',
    account_number: '9876543210',
    account_holder_name: clip('Campus 1 Admisi'),
    scope_type: 'schools',
    school_location_ids: [1, 2],
    school_location_names: [clip('Campus 1'), clip('Campus 2')],
    is_active: true,
    notes: clip('TF manual SD/SMP'),
  },
];

/** @deprecated use getDummyBankAccountStore() */
export const DUMMY_BANK_ACCOUNTS = DUMMY_BANK_ACCOUNTS_DEFAULT;

function persistBankAccounts(rows: DummyBankAccount[]): void {
  bankAccountStore = rows;
  writeLs(BANK_ACCOUNTS_LS_KEY, rows);
}

export function getDummyBankAccountStore(): DummyBankAccount[] {
  if (!bankAccountStore) {
    const loaded = readLs<DummyBankAccount[] | null>(BANK_ACCOUNTS_LS_KEY, null);
    bankAccountStore =
      loaded && Array.isArray(loaded) && loaded.length
        ? loaded.map((row) => ({ ...row }))
        : DUMMY_BANK_ACCOUNTS_DEFAULT.map((row) => ({ ...row }));
    const maxId = bankAccountStore.reduce((max, row) => Math.max(max, +row.bank_account_id || 0), 0);
    bankAccountSeq = Math.max(maxId + 1, 3);
    if (!loaded || !loaded.length) {
      writeLs(BANK_ACCOUNTS_LS_KEY, bankAccountStore);
    }
  }
  return bankAccountStore;
}

/** Deterministic local inquiry for Bank Account drawer (dummy session). */
export function inquireDummyBankAccount(
  bankCode: string,
  accountNumber: string,
): {
  status: boolean;
  message?: string;
  data?: { bank_code: string; bank_name: string; account_number: string; account_holder_name: string };
} {
  const bank = DUMMY_BANKS.find((b) => b.bank_code === String(bankCode));
  const number = String(accountNumber || '').replace(/\D/g, '');
  if (!bank) {
    return { status: false, message: 'Bank tidak ditemukan' };
  }
  if (!number || number.length < 6) {
    return { status: false, message: 'Nomor rekening tidak valid' };
  }

  const known: Record<string, string> = {
    'bca:1234567890': 'Yayasan Sokrates',
    'mandiri:9876543210': 'Campus 1 Admisi',
  };
  const key = `${bank.bank_code}:${number}`;
  const holder = known[key] || `REK ${bank.bank_name.toUpperCase()} ${number.slice(-4)}`;

  return {
    status: true,
    data: {
      bank_code: bank.bank_code,
      bank_name: bank.bank_name,
      account_number: number,
      account_holder_name: holder,
    },
  };
}

export function listDummyBankAccounts(search?: string): DummyBankAccount[] {
  const rows = getDummyBankAccountStore();
  const q = (search || '').trim().toLowerCase();
  if (!q) {
    return [...rows];
  }
  return rows.filter((row) => {
    const hay = [
      row.bank_name,
      row.account_number,
      row.account_holder_name,
      row.scope_type,
      ...(row.school_location_names || []),
    ]
      .join(' ')
      .toLowerCase();
    return hay.includes(q);
  });
}

export function upsertDummyBankAccount(
  payload: Omit<DummyBankAccount, 'bank_account_id'> & { bank_account_id?: number },
): DummyBankAccount {
  const store = getDummyBankAccountStore();
  if (payload.bank_account_id) {
    const idx = store.findIndex((r) => r.bank_account_id === payload.bank_account_id);
    if (idx >= 0) {
      store[idx] = { ...store[idx], ...payload, bank_account_id: payload.bank_account_id };
      persistBankAccounts([...store]);
      return store[idx];
    }
  }
  const row: DummyBankAccount = {
    bank_account_id: bankAccountSeq++,
    bank_code: payload.bank_code || '',
    bank_name: payload.bank_name,
    account_number: payload.account_number,
    account_holder_name: payload.account_holder_name,
    scope_type: payload.scope_type,
    school_location_ids: payload.school_location_ids || [],
    school_location_names: payload.school_location_names || [],
    is_active: payload.is_active !== false,
    notes: payload.notes || '',
  };
  store.unshift(row);
  persistBankAccounts([...store]);
  return row;
}

export function deleteDummyBankAccount(bankAccountId: number): boolean {
  const store = getDummyBankAccountStore();
  const idx = store.findIndex((r) => r.bank_account_id === bankAccountId);
  if (idx < 0) {
    return false;
  }
  store.splice(idx, 1);
  persistBankAccounts([...store]);
  return true;
}

export function getDummyBankAccount(bankAccountId: number): DummyBankAccount | null {
  return getDummyBankAccountStore().find((r) => r.bank_account_id === +bankAccountId) || null;
}

const BANK_LOGO_CODES = new Set(['bca', 'mandiri', 'bni', 'bri']);

/** Local brand mark path for bank preview cards. */
export function getBankLogoPath(bankCode: string): string {
  const code = String(bankCode || '')
    .trim()
    .toLowerCase();
  if (BANK_LOGO_CODES.has(code)) {
    return `assets/images/banks/${code}.svg`;
  }
  return 'assets/images/banks/default.svg';
}

/** Active bank accounts for a school (foundation + matching multi-school). */
export function listBankAccountsForSchool(schoolLocationId?: number | null): DummyBankAccount[] {
  const locationId = schoolLocationId != null ? +schoolLocationId : null;
  return getDummyBankAccountStore().filter((row) => {
    if (!row.is_active) {
      return false;
    }
    if (row.scope_type === 'foundation') {
      return true;
    }
    if (!locationId) {
      return true;
    }
    return (row.school_location_ids || []).includes(locationId);
  }).map((row) => ({
    ...row,
    label: `${row.bank_name} · ${row.account_number} · ${row.account_holder_name}`,
  }));
}

export const DUMMY_REGISTRATION_STEPS = DUMMY_BATCH_STEPS.map((step_name, index) => ({
  step_id: index + 1,
  step_name,
  step_order: index + 1,
  agreements: [],
}));

export const DUMMY_BATCHES_DEFAULT = times(DUMMY_LIST_COUNT, (i) => {
  const school = DUMMY_SCHOOL_LOCATIONS[(i - 1) % DUMMY_SCHOOL_LOCATIONS.length];
  return {
    batch_id: i,
    tenant_uuid: TENANT,
    academic_year: '2025/2026',
    school_location_id: school.school_location_id,
    school_level_id: school.school_level_id,
    school_name: school.school_name,
    school_location_name: school.school_location_name,
    school_level_name: school.school_level_name,
    batch_name: clip(`Batch ${i}`),
    label: clip(`Batch ${i}`),
    participant_category: i % 2 === 0 ? 'External' : 'Internal',
    start_datetime: '2025-01-01T00:00:00.000Z',
    end_datetime: '2025-12-31T23:59:59.000Z',
    batch_full: false,
    candidate_registered: 5 + (i % 5),
    max_register: 100,
    candidate_accepted: 2 + (i % 3),
    max_accepted: 50,
    is_online: true,
    is_offline: false,
    registration_steps: DUMMY_REGISTRATION_STEPS.map((step) => ({ ...step })),
    registration_payment_amount: 500000,
    registration_payment_date: '2025-06-30T00:00:00.000Z',
    registration_payment_bank_account_id: 1,
    final_payment_bank_account_id: 1,
    notes: [],
  };
});

/** Runtime alias — prefer getDummyBatchStore() for mutable list. */
export const DUMMY_BATCHES = DUMMY_BATCHES_DEFAULT;

const BATCHES_LS_KEY = 'batches';
const BATCH_DRAFT_LS_KEY = 'batch_form_draft';
let batchStore: any[] | null = null;
let batchSeq = DUMMY_LIST_COUNT + 1;

export function getDummyBatchStore(): any[] {
  if (!batchStore) {
    const loaded = readLs<any[] | null>(BATCHES_LS_KEY, null);
    batchStore =
      loaded && Array.isArray(loaded) && loaded.length
        ? loaded
        : DUMMY_BATCHES_DEFAULT.map((row) => ({ ...row, registration_steps: (row.registration_steps || []).map((s) => ({ ...s })) }));
    const maxId = batchStore.reduce((max, row) => Math.max(max, +row.batch_id || 0), 0);
    batchSeq = Math.max(maxId + 1, DUMMY_LIST_COUNT + 1);
    if (!loaded || !loaded.length) {
      writeLs(BATCHES_LS_KEY, batchStore);
    }
  }
  return batchStore;
}

function persistBatches(rows: any[]): void {
  batchStore = rows;
  writeLs(BATCHES_LS_KEY, rows);
}

export function getDummyBatch(batchId: number): any | null {
  return getDummyBatchStore().find((b) => +b.batch_id === +batchId) || null;
}

export function upsertDummyBatch(payload: any): any {
  const store = getDummyBatchStore();
  const id = payload?.batch_id ? +payload.batch_id : null;
  if (id) {
    const idx = store.findIndex((b) => +b.batch_id === id);
    if (idx >= 0) {
      store[idx] = { ...store[idx], ...payload, batch_id: id };
      persistBatches([...store]);
      return store[idx];
    }
  }
  const row = {
    ...payload,
    batch_id: batchSeq++,
    tenant_uuid: payload?.tenant_uuid || TENANT,
    label: payload?.label || payload?.batch_name || `Batch ${batchSeq - 1}`,
  };
  store.unshift(row);
  persistBatches([...store]);
  return row;
}

export function deleteDummyBatch(batchId: number): boolean {
  const store = getDummyBatchStore();
  const idx = store.findIndex((b) => +b.batch_id === +batchId);
  if (idx < 0) {
    return false;
  }
  store.splice(idx, 1);
  persistBatches([...store]);
  return true;
}

export function saveDummyBatchFormDraft(draft: any): void {
  writeLs(BATCH_DRAFT_LS_KEY, draft || null);
}

export function loadDummyBatchFormDraft<T = any>(): T | null {
  return readLs<T | null>(BATCH_DRAFT_LS_KEY, null);
}

export function clearDummyBatchFormDraft(): void {
  removeLs(BATCH_DRAFT_LS_KEY);
}

const STATUSES = [
  { current_status: 'registration', current_status_label: clip('Registration') },
  { current_status: 'registration_payment', current_status_label: clip('Reg Payment') },
  { current_status: 'test_schedule', current_status_label: clip('Test Schedule') },
  { current_status: 'test_result', current_status_label: clip('Test Result') },
  { current_status: 'store', current_status_label: clip('Store') },
  { current_status: 'final_payment', current_status_label: clip('Final Payment') },
  { current_status: 'completed', current_status_label: clip('Completed') },
];

/** Group every 3 candidates as siblings; first id in group is primary. */
function dummySiblingMeta(i: number) {
  const groupStart = Math.floor((i - 1) / 3) * 3 + 1;
  const groupIds = [groupStart, groupStart + 1, groupStart + 2].filter((id) => id <= DUMMY_LIST_COUNT);
  // Leave some solo candidates (groups starting at 4, 7, … every other trio)
  const hasSiblings = groupIds.length > 1 && Math.floor((i - 1) / 3) % 2 === 0;
  if (!hasSiblings) {
    return {
      has_siblings: false,
      is_first_sibling: true,
      first_sibling_id: null,
      first_sibling_name: null,
      sibling_names: [],
      siblings: [],
      siblings_of_label: null,
    };
  }

  const firstId = groupIds[0];
  const firstName = clip(`Kandidat ${firstId}`);
  const siblings = groupIds
    .filter((id) => id !== i)
    .map((id) => {
      const school = DUMMY_SCHOOL_LOCATIONS[(id - 1) % DUMMY_SCHOOL_LOCATIONS.length];
      return {
        candidate_id: id,
        candidate_name: clip(`Kandidat ${id}`),
        photo_url: null,
        year_level_name: clip(`Tingkat ${((id - 1) % 10) + 1}`),
        school_name: school.school_name,
        school_location_name: school.school_location_name,
        school_level_name: school.school_level_name,
        gender: id % 2 === 0 ? 'Female' : 'Male',
      };
    });
  const isFirst = i === firstId;

  return {
    has_siblings: true,
    is_first_sibling: isFirst,
    first_sibling_id: firstId,
    first_sibling_name: firstName,
    sibling_names: siblings.map((s) => s.candidate_name),
    siblings,
    siblings_of_label: isFirst ? null : firstName,
  };
}

function dummyTestMeta(statusKey: string, i: number) {
  const hasSchedule = !['registration', 'registration_payment'].includes(statusKey);
  if (!hasSchedule) {
    return {
      test_date: null,
      test_status: null,
      attendance_status: null,
      test_room: null,
      test_result: null,
      score: null,
    };
  }

  const hasResult = ['test_result', 'store', 'final_payment', 'completed'].includes(statusKey);
  const attendance = i % 3 === 0 ? 'absent' : 'present';
  const passed = i % 2 === 0;

  return {
    test_date: '2025-07-01T08:00:00.000Z',
    test_status: hasResult ? 'completed' : statusKey === 'test_schedule' ? 'scheduled' : 'waiting',
    attendance_status: statusKey === 'test_schedule' && i % 5 === 0 ? null : attendance,
    test_room: clip(`R. ${String.fromCharCode(65 + ((i - 1) % 5))}${(i % 3) + 1}`),
    test_result: hasResult ? (passed ? 'accepted' : 'rejected') : null,
    score: hasResult ? 60 + (i % 40) : null,
  };
}

export function buildDummyCandidates(count = DUMMY_LIST_COUNT) {
  return times(count, (i) => {
    const status = STATUSES[(i - 1) % STATUSES.length];
    const batch = DUMMY_BATCHES[(i - 1) % DUMMY_BATCHES.length];
    const school = DUMMY_SCHOOL_LOCATIONS[(i - 1) % DUMMY_SCHOOL_LOCATIONS.length];
    const sibling = dummySiblingMeta(i);
    const test = dummyTestMeta(status.current_status, i);
    return {
      candidate_id: i,
      tenant_uuid: TENANT,
      batch_id: batch.batch_id,
      batch_name: batch.batch_name,
      candidate_name: clip(`Kandidat ${i}`),
      nisn: clip(`${1000000000 + i}`),
      form_number: clip(`FRM-${String(i).padStart(4, '0')}`),
      enroll_school_location_id: school.school_location_id,
      enroll_school_level_id: school.school_level_id,
      school_location_name: school.school_location_name,
      school_level_name: school.school_level_name,
      school_name: school.school_name,
      origin_school: clip(`Asal ${i}`),
      year_level_id: ((i - 1) % 10) + 1,
      year_level_name: clip(`Tingkat ${((i - 1) % 10) + 1}`),
      gender: i % 2 === 0 ? 'Female' : 'Male',
      date_of_birth: `2010-0${(i % 9) + 1}-15`,
      email: clip(`k${i}@dummy.local`),
      phone_number: clip(`0812345${String(i).padStart(4, '0')}`),
      username: clip(`cand${i}`),
      participant_category: batch.participant_category,
      current_status: status.current_status,
      current_status_label: status.current_status_label,
      next_status: null,
      next_status_label: null,
      created_at: '2025-06-01T08:00:00.000Z',
      is_re_register: false,
      staff_name: clip('Local Admin'),
      contact: clip(`0812345${String(i).padStart(4, '0')}`),
      waiting_list_assigned_by: clip('Local Admin'),
      batch_details_previous: batch.batch_name,
      batch_details_targets: clip(`Batch ${((i % 10) + 1)}`),
      has_siblings: sibling.has_siblings,
      is_first_sibling: sibling.is_first_sibling,
      first_sibling_id: sibling.first_sibling_id,
      first_sibling_name: sibling.first_sibling_name,
      sibling_names: sibling.sibling_names,
      siblings: sibling.siblings,
      siblings_of_label: sibling.siblings_of_label,
      test_date: test.test_date,
      test_status: test.test_status,
      attendance_status: test.attendance_status,
      test_room: test.test_room,
      test_result: test.test_result,
      score: test.score,
      // Payment payloads so list AKSI eye buttons render under dummy session
      allow_manual_payment: i % 3 === 0,
      final_payment_status: i % 2 === 0 ? 'paid' : 'unpaid',
      registration_payment: [
        {
          payment_id: i,
          payment_amount: 500000,
          payment_status: 'waiting_for_verification',
          payment_date: '2025-06-01T00:00:00.000Z',
        },
      ],
      payment: {
        payment_id: i,
        payment_amount: 500000,
        payment_status: 'confirmed',
      },
      waiting_for_verification_final_payments:
        i % 2 === 1
          ? [
              {
                payment_id: i,
                payment_amount: 2500000,
                payment_status: 'waiting_for_verification',
                payment_date: '2025-08-01T00:00:00.000Z',
              },
            ]
          : [],
      confirmed_final_payments:
        i % 2 === 0
          ? [
              {
                payment_id: i,
                payment_amount: 2500000,
                payment_status: 'confirmed',
                payment_date: '2025-08-01T00:00:00.000Z',
              },
            ]
          : [],
    };
  });
}

export const DUMMY_CANDIDATES = buildDummyCandidates(DUMMY_LIST_COUNT);

/** Nested payload expected by information-v2 (candidateDetail / candidateMe). */
export function buildDummyCandidateDetail(candidateId = 1) {
  const base = DUMMY_CANDIDATES.find((c) => c.candidate_id === candidateId) || DUMMY_CANDIDATES[0];
  const batch = DUMMY_BATCHES.find((b) => b.batch_id === base.batch_id) || DUMMY_BATCHES[0];
  return {
    candidate: {
      ...base,
      batch_academic_year: batch.academic_year,
      disable_edit_button: false,
      place_of_birth: clip('Jakarta'),
      address: clip(`Jl Dummy ${base.candidate_id}`),
      religion: clip('Islam'),
      nationality: clip('WNI'),
      blood_type: 'O',
      previous_school: base.origin_school,
    },
    status: {
      // Keep Profile tab enabled in local dummy (registration_unfilled disables it)
      current_status: 'completed',
      current_status_label: clip('Completed'),
      cancelled_notes: null,
    },
    steps: DUMMY_REGISTRATION_STEPS.map((step) => ({
      ...step,
      agreements: [],
      is_done: step.step_order === 1,
    })),
    schedules: [],
    notes: [],
    parents: {
      father: {
        name: clip(`Ayah ${base.candidate_id}`),
        phone_number: '081111111111',
        email: clip(`ayah${base.candidate_id}@d.local`),
      },
      mother: {
        name: clip(`Ibu ${base.candidate_id}`),
        phone_number: '082222222222',
        email: clip(`ibu${base.candidate_id}@d.local`),
      },
    },
    siblings: [],
    achievements: [],
  };
}

function pdfEscape(value: string): string {
  return String(value == null ? '' : value)
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/[^\x20-\x7E]/g, ' ');
}

function pdfPad(n: number): string {
  const raw = String(n);
  return ('0000000000' + raw).slice(-10);
}

function pdfDocument(stream: string): Blob {
  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] ' +
      '/Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n',
    '4 0 obj\n<< /Length ' + stream.length + ' >>\nstream\n' + stream + '\nendstream\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
  ];
  let body = '%PDF-1.4\n';
  const offsets: number[] = [];
  objects.forEach((obj) => {
    offsets.push(body.length);
    body += obj;
  });
  const xrefStart = body.length;
  let xref = 'xref\n0 ' + (objects.length + 1) + '\n0000000000 65535 f \n';
  offsets.forEach((offset) => {
    xref += pdfPad(offset) + ' 00000 n \n';
  });
  body += xref;
  body += 'trailer\n<< /Size ' + (objects.length + 1) + ' /Root 1 0 R >>\n';
  body += 'startxref\n' + xrefStart + '\n%%EOF';
  return new Blob([body], { type: 'application/pdf' });
}

/** One-page profile PDF so the list action can download without the export service. */
export function buildDummyCandidateProfilePdf(candidateId: number): Blob {
  const detail = buildDummyCandidateDetail(candidateId);
  const c = detail.candidate;
  const father = detail.parents.father;
  const mother = detail.parents.mother;
  const siblingNames = c.sibling_names || [];
  const lines = [
    'Nama             : ' + (c.candidate_name || '-'),
    'No. Form         : ' + (c.form_number || '-'),
    'NISN             : ' + (c.nisn || '-'),
    'Jenis Kelamin    : ' + (c.gender || '-'),
    'Tanggal Lahir    : ' + (c.date_of_birth || '-'),
    'Tempat Lahir     : ' + (c.place_of_birth || '-'),
    'Agama            : ' + (c.religion || '-'),
    'Kewarganegaraan  : ' + (c.nationality || '-'),
    'Alamat           : ' + (c.address || '-'),
    'Asal Sekolah     : ' + (c.origin_school || '-'),
    'Tingkat          : ' + (c.year_level_name || '-'),
    'Lokasi Sekolah   : ' + (c.school_location_name || '-'),
    'Batch            : ' + (c.batch_name || '-'),
    'Tahun Ajaran     : ' + (c.batch_academic_year || '-'),
    'Status           : ' + (c.current_status_label || '-'),
    'Email            : ' + (c.email || '-'),
    'Telepon          : ' + (c.phone_number || c.contact || '-'),
    'Nama Ayah        : ' + (father.name || '-'),
    'Nama Ibu         : ' + (mother.name || '-'),
    'Saudara          : ' + (siblingNames.length ? siblingNames.join(', ') : '-'),
  ];
  const commands = [
    '0.145 0.267 0.561 rg',
    '0 790 595 52 re f',
    '1 1 1 rg',
    'BT',
    '/F2 18 Tf',
    '48 814 Td',
    '(' + pdfEscape('PROFIL KANDIDAT') + ') Tj',
    '/F1 10 Tf',
    '0 -16 Td',
    '(' + pdfEscape('Local Dummy School') + ') Tj',
    'ET',
    '0.067 0.094 0.153 rg',
    'BT',
    '/F1 11 Tf',
    '48 752 Td',
  ];
  lines.forEach((line, index) => {
    if (index > 0) {
      commands.push('0 -22 Td');
    }
    commands.push('(' + pdfEscape(line) + ') Tj');
  });
  commands.push('ET');
  return pdfDocument(commands.join('\n'));
}

export function buildDummyCandidateSiblings(candidateId = 1) {
  // Return empty list so information-v2 uses elseBlock (no nested nb-tabset).
  // Nested Nebular tabsets collapse locally and render a blank body.
  return [];
}

export const DUMMY_AGREEMENTS = times(DUMMY_LIST_COUNT, (i) => {
  const school = DUMMY_SCHOOL_LOCATIONS[(i - 1) % DUMMY_SCHOOL_LOCATIONS.length];
  const active = i % 2 === 0;
  return {
    agreement_id: i,
    agreement_master_id: i,
    agreement_name: clip(`Agreement ${i}`),
    agreement_title: clip(`Perjanjian ${i}`),
    agreement_content: `<p>Isi perjanjian dummy ${i}</p>`,
    status: active ? 'active' : 'draft',
    agreement_active_status: active ? 'ACTIVE' : 'INACTIVE',
    revision: i % 3,
    signature_count: i % 20,
    approved_count: i % 20,
    school_location_id: school.school_location_id,
    school_location_ids: [school.school_location_id],
    school_location_names: school.school_location_name,
    school_locations: [
      {
        school_location_id: school.school_location_id,
        school_location_name: school.school_location_name,
        school_short_name: school.school_short_name,
        school_name: school.school_name,
      },
    ],
    revision_histories: [],
    created_at: '2025-01-01T00:00:00.000Z',
    created_by: 1,
    created_by_name: clip('Local Admin'),
    updated_at: null,
    updated_by_name: null,
  };
});

export const DUMMY_AGREEMENT_SIGNATURES = times(DUMMY_LIST_COUNT, (i) => ({
  signature_id: i,
  candidate_id: ((i - 1) % DUMMY_LIST_COUNT) + 1,
  candidate_name: clip(`Kandidat ${i}`),
  batch_name: clip(`Batch ${((i - 1) % 10) + 1}`),
  signed_by: clip('Parent'),
  signed_at: '2025-06-01T08:00:00.000Z',
}));

/** Criteria list expects grouped rows, not flat criteria items. */
export const DUMMY_CRITERIA = times(DUMMY_LIST_COUNT, (i) => {
  const school = DUMMY_SCHOOL_LOCATIONS[(i - 1) % DUMMY_SCHOOL_LOCATIONS.length];
  return {
    academic_year: '2025/2026',
    school_level_id: school.school_level_id,
    school_location_id: school.school_location_id,
    school_location_name: school.school_location_name,
    total_assessment: 2,
    criterias: [
      {
        criteria_id: i * 2 - 1,
        criteria_name: clip(`Krit ${i}A`),
        minimum_score: 70,
        assessments: [{ assessment_name: clip('Tes Tertulis') }],
      },
      {
        criteria_id: i * 2,
        criteria_name: clip(`Krit ${i}B`),
        minimum_score: 65,
        assessments: [{ assessment_name: clip('Wawancara') }],
      },
    ],
  };
});

export const DUMMY_SCHEDULES = times(DUMMY_LIST_COUNT, (i) => {
  const school = DUMMY_SCHOOL_LOCATIONS[(i - 1) % DUMMY_SCHOOL_LOCATIONS.length];
  const batch = DUMMY_BATCHES[(i - 1) % DUMMY_BATCHES.length];
  return {
    schedule_id: i,
    schedule_name: clip(`Jadwal ${i}`),
    school_name: school.school_name,
    school_location_id: school.school_location_id,
    school_location_name: school.school_location_name,
    batch_id: batch.batch_id,
    batch_name: batch.batch_name,
    test_batch: batch.batch_name,
    academic_year: '2025/2026',
    total_participant: 10 + (i % 40),
    announcement: '2025-07-15T09:00:00.000Z',
    start_datetime: '2025-07-01T08:00:00.000Z',
    end_datetime: '2025-07-01T12:00:00.000Z',
    criterias: [],
    participants: [],
    monitoring: false,
  };
});

export const DUMMY_TEST_ATTENDANCES = times(DUMMY_LIST_COUNT, (i) => {
  const candidate = DUMMY_CANDIDATES[(i - 1) % DUMMY_CANDIDATES.length];
  return {
    attendance_id: i,
    candidate_id: candidate.candidate_id,
    candidate_name: candidate.candidate_name,
    form_number: candidate.form_number,
    gender: candidate.gender,
    date_of_birth: candidate.date_of_birth,
    schedule_id: ((i - 1) % 10) + 1,
    test_date: '2025-07-01T08:00:00.000Z',
    status: i % 2 === 0 ? 'present' : 'absent',
  };
});

/** Score list page expects object with chart series + lists, not a flat array. */
export const DUMMY_SCORE_LIST_RESPONSE = {
  max_register_chart: [{ name: 'Max Register', data: times(10, (i) => 10 + i * 2) }],
  max_accepted_chart: [{ name: 'Max Accepted', data: times(10, (i) => 5 + i) }],
  lists: times(DUMMY_LIST_COUNT, (i) => {
    const school = DUMMY_SCHOOL_LOCATIONS[(i - 1) % DUMMY_SCHOOL_LOCATIONS.length];
    const candidate = DUMMY_CANDIDATES[(i - 1) % DUMMY_CANDIDATES.length];
    return {
      score_id: i,
      candidate_id: candidate.candidate_id,
      candidate_name: candidate.candidate_name,
      student_name: candidate.candidate_name,
      school_name: school.school_name,
      school_level_name: school.school_level_name,
      schedule_id: ((i - 1) % 10) + 1,
      score: 60 + (i % 40),
      test_result: i % 2 === 0 ? 'accepted' : 'rejected',
    };
  }),
};

/** Kept for detail/participant endpoints that still expect row-level scores. */
export const DUMMY_SCORES = DUMMY_SCORE_LIST_RESPONSE.lists;

export const DUMMY_FEE_RELATIONS = times(DUMMY_LIST_COUNT, (i) => {
  const candidate = DUMMY_CANDIDATES[(i - 1) % DUMMY_CANDIDATES.length];
  const batch = DUMMY_BATCHES[(i - 1) % DUMMY_BATCHES.length];
  const school = DUMMY_SCHOOL_LOCATIONS[(i - 1) % DUMMY_SCHOOL_LOCATIONS.length];
  const feeAmount = 1000000 * ((i % 10) + 1);
  return {
    fee_relation_id: i,
    school_fee_student_relation_id: i,
    candidate_id: candidate.candidate_id,
    candidate_name: candidate.candidate_name,
    student_name: candidate.candidate_name,
    batch_id: batch.batch_id,
    batch_name: batch.batch_name,
    school_location_name: school.school_location_name,
    school_level_name: school.school_level_name,
    fee_name: clip(`Biaya ${i}`),
    fee_amount: feeAmount,
    fee_amount_original: feeAmount,
    total_discount: 0,
    total_payment: Math.floor(feeAmount / 2),
    final_payment_amount: Math.floor(feeAmount / 2),
    current_status: i % 2 === 0 ? 'payment_final_waiting' : 'payment_final_confirmation_waiting',
    start_datetime: batch.start_datetime,
    end_datetime: batch.end_datetime,
    amount: feeAmount,
  };
});

export const DUMMY_PAYMENT_REPORTS = times(DUMMY_LIST_COUNT, (i) => {
  const candidate = DUMMY_CANDIDATES[(i - 1) % DUMMY_CANDIDATES.length];
  const batch = DUMMY_BATCHES[(i - 1) % DUMMY_BATCHES.length];
  const school = DUMMY_SCHOOL_LOCATIONS[(i - 1) % DUMMY_SCHOOL_LOCATIONS.length];
  return {
    candidate_id: candidate.candidate_id,
    candidate_name: candidate.candidate_name,
    batch_name: batch.batch_name,
    school_location_name: school.school_location_name,
    school_level_name: school.school_level_name,
    fee_final: 5000000,
    total_final_payment: 2500000,
    outstanding_final: 2500000,
    final_payment_status: i % 2 === 0 ? 'paid' : 'unpaid',
    final_payment_date: '2025-08-01T00:00:00.000Z',
    fee_registration: 500000,
    registration_payment_amount: 500000,
    outstanding_registration: 0,
    registration_payment_status: 'paid',
    registration_payment_date: '2025-06-01T00:00:00.000Z',
  };
});

export const DUMMY_CUSTOM_FORMS = times(DUMMY_LIST_COUNT, (i) => {
  const school = DUMMY_SCHOOL_LOCATIONS[(i - 1) % DUMMY_SCHOOL_LOCATIONS.length];
  const year = DUMMY_ACADEMIC_YEARS[(i - 1) % DUMMY_ACADEMIC_YEARS.length];
  return {
    custom_registration_form_id: i,
    custom_registration_form_name: clip(`Form Reg ${i}`),
    academic_year: year.academic_year_val,
    school_locations: [
      {
        school_location_id: school.school_location_id,
        school_location_name: school.school_location_name,
      },
    ],
    created_at: '2025-01-01T00:00:00.000Z',
    created_by: 1,
    created_by_name: clip('Local Admin'),
  };
});

export const DUMMY_DISCOUNTS = times(DUMMY_LIST_COUNT, (i) => {
  const school = DUMMY_SCHOOL_LOCATIONS[(i - 1) % DUMMY_SCHOOL_LOCATIONS.length];
  return {
    discount_id: i,
    discount_name: clip(`Diskon ${i}`),
    discount_type: i % 2 === 0 ? 'percentage' : 'nominal',
    discount_value: i % 2 === 0 ? 10 : 500000,
    school_location_id: school.school_location_id,
    school_location_name: school.school_location_name,
  };
});

export const DUMMY_RE_REGISTER = times(DUMMY_LIST_COUNT, (i) => {
  const batch = DUMMY_BATCHES[(i - 1) % DUMMY_BATCHES.length];
  const school = DUMMY_SCHOOL_LOCATIONS[(i - 1) % DUMMY_SCHOOL_LOCATIONS.length];
  return {
    re_register_id: i,
    batch_step_target: clip('Registration'),
    total: (i % 20) + 2,
    batch_target: {
      batch_id: batch.batch_id,
      batch_name: batch.batch_name,
      school_location_name: school.school_location_name,
    },
  };
});

export const DUMMY_RELIGIONS = [
  { religion_id: 1, religion_name: 'Islam' },
  { religion_id: 2, religion_name: 'Kristen' },
  { religion_id: 3, religion_name: 'Katolik' },
  { religion_id: 4, religion_name: 'Hindu' },
  { religion_id: 5, religion_name: 'Buddha' },
  { religion_id: 6, religion_name: 'Konghucu' },
  { religion_id: 7, religion_name: 'Lainnya' },
  { religion_id: 8, religion_name: clip('Agama 8') },
  { religion_id: 9, religion_name: clip('Agama 9') },
  { religion_id: 10, religion_name: clip('Agama 10') },
];

export const DUMMY_NATIONALITIES = times(10, (i) => ({
  nationality_id: i,
  nationality_name: i === 1 ? 'Indonesia' : clip(`Kewarganegaraan ${i}`),
}));

export const DUMMY_COUNTRIES = times(10, (i) => ({
  country_id: i,
  country_name: i === 1 ? 'Indonesia' : clip(`Negara ${i}`),
}));

export const DUMMY_PROVINCES = times(10, (i) => ({
  province_id: i,
  province_name: clip(`Provinsi ${i}`),
  country_id: 1,
}));

export interface DummyYearLevel {
  year_level_id: number;
  year_level_name: string;
  description: string;
  label: string;
  school_level_id: number;
  school_location_id: number;
  order_number: number;
}

const YEAR_LEVELS_LS_KEY = 'year_levels';

/** Seed defaults for batch quota table (`description` is what the UI displays). */
export const DUMMY_YEAR_LEVELS_DEFAULT: DummyYearLevel[] = [
  ...['Kelas 1', 'Kelas 2', 'Kelas 3', 'Kelas 4', 'Kelas 5', 'Kelas 6'].map((name, idx) => ({
    year_level_id: idx + 1,
    year_level_name: name,
    description: name,
    label: name,
    school_level_id: 1,
    school_location_id: 1,
    order_number: idx + 1,
  })),
  ...['Kelas 7', 'Kelas 8', 'Kelas 9'].map((name, idx) => ({
    year_level_id: idx + 7,
    year_level_name: name,
    description: name,
    label: name,
    school_level_id: 2,
    school_location_id: 2,
    order_number: idx + 1,
  })),
  ...['Kelas 10', 'Kelas 11', 'Kelas 12'].map((name, idx) => ({
    year_level_id: idx + 10,
    year_level_name: name,
    description: name,
    label: name,
    school_level_id: 3,
    school_location_id: 3,
    order_number: idx + 1,
  })),
];

/** @deprecated use getDummyYearLevelStore() — kept for callers that still import the const name */
export const DUMMY_YEAR_LEVELS = DUMMY_YEAR_LEVELS_DEFAULT;

let yearLevelStore: DummyYearLevel[] | null = null;
let yearLevelSeq = 13;

function cloneYearLevels(rows: DummyYearLevel[]): DummyYearLevel[] {
  return rows.map((row) => ({ ...row }));
}

function persistYearLevels(rows: DummyYearLevel[]): void {
  yearLevelStore = rows;
  writeLs(YEAR_LEVELS_LS_KEY, rows);
}

function loadYearLevelsFromStorage(): DummyYearLevel[] {
  const loaded = readLs<DummyYearLevel[] | null>(YEAR_LEVELS_LS_KEY, null);
  if (loaded && Array.isArray(loaded) && loaded.length) {
    return cloneYearLevels(loaded);
  }
  const seeded = cloneYearLevels(DUMMY_YEAR_LEVELS_DEFAULT);
  writeLs(YEAR_LEVELS_LS_KEY, seeded);
  return seeded;
}

export function getDummyYearLevelStore(): DummyYearLevel[] {
  if (!yearLevelStore) {
    yearLevelStore = loadYearLevelsFromStorage();
    const maxId = yearLevelStore.reduce((max, row) => Math.max(max, +row.year_level_id || 0), 0);
    yearLevelSeq = maxId + 1;
  }
  return yearLevelStore;
}

export function resetDummyYearLevels(): DummyYearLevel[] {
  persistYearLevels(cloneYearLevels(DUMMY_YEAR_LEVELS_DEFAULT));
  yearLevelSeq = 13;
  return getDummyYearLevelStore();
}

/** Filter dummy year levels by school level / location from API request body. */
export function listDummyYearLevels(filter?: {
  school_level_id?: number;
  school_location_id?: number;
}): DummyYearLevel[] {
  const schoolLevelId = filter?.school_level_id ? +filter.school_level_id : null;
  const schoolLocationId = filter?.school_location_id ? +filter.school_location_id : null;
  let rows = [...getDummyYearLevelStore()];
  if (schoolLevelId) {
    rows = rows.filter((row) => +row.school_level_id === schoolLevelId);
  }
  if (!rows.length && schoolLocationId) {
    const location = DUMMY_SCHOOL_LOCATIONS.find((s) => +s.school_location_id === schoolLocationId);
    if (location) {
      rows = getDummyYearLevelStore().filter((row) => +row.school_level_id === +location.school_level_id);
    }
  }
  return rows.length ? rows : [...getDummyYearLevelStore()];
}

export function upsertDummyYearLevel(
  payload: Partial<DummyYearLevel> & { year_level_id: number },
): DummyYearLevel | null {
  const store = getDummyYearLevelStore();
  const idx = store.findIndex((row) => +row.year_level_id === +payload.year_level_id);
  if (idx < 0) {
    return null;
  }
  const name = String(payload.year_level_name || payload.description || store[idx].year_level_name).trim();
  store[idx] = {
    ...store[idx],
    ...payload,
    year_level_id: +payload.year_level_id,
    year_level_name: name,
    description: name,
    label: name,
  };
  persistYearLevels([...store]);
  return store[idx];
}

export function addDummyYearLevel(payload: {
  year_level_name?: string;
  school_level_id?: number;
  school_location_id?: number;
}): DummyYearLevel {
  const store = getDummyYearLevelStore();
  const name = String(payload.year_level_name || `Kelas ${yearLevelSeq}`).trim();
  const row: DummyYearLevel = {
    year_level_id: yearLevelSeq++,
    year_level_name: name,
    description: name,
    label: name,
    school_level_id: +(payload.school_level_id || 1),
    school_location_id: +(payload.school_location_id || 1),
    order_number: store.filter((r) => +r.school_level_id === +(payload.school_level_id || 1)).length + 1,
  };
  store.push(row);
  persistYearLevels([...store]);
  return row;
}

export function removeDummyYearLevel(yearLevelId: number): boolean {
  const store = getDummyYearLevelStore();
  const idx = store.findIndex((row) => +row.year_level_id === +yearLevelId);
  if (idx < 0) {
    return false;
  }
  store.splice(idx, 1);
  persistYearLevels([...store]);
  return true;
}

export const DUMMY_MENU = {
  ADMISSION_REPORT_VIEW: { status: 'new', link_old: null },
  ADMISSION_AGREEMENT_VIEW: { status: 'new', link_old: null },
  ADMISSION_CUSTOM_REGISTRATION_FORM_VIEW: { status: 'new', link_old: null },
  ADMISSION_PARENT_REGISTRATION: { status: 'new', link_old: null },
  ADMISSION_BATCH_VIEW: { status: 'new', link_old: null },
  ADMISSION_TEST_CRITERIA_VIEW: { status: 'new', link_old: null },
  ADMISSION_TEST_SCHEDULE_PERIOD_VIEW: { status: 'new', link_old: null },
  ADMISSION_TEST_ATTENDANCE_VIEW: { status: 'new', link_old: null },
  ADMISSION_CANDIDATE_VIEW: { status: 'new', link_old: null },
  ADMISSION_BANK_ACCOUNT_VIEW: { status: 'new', link_old: null },
};

export const DUMMY_TENANT_PRODUCTS = [
  { code: 'lms_admission', name: 'LMS Admission', enabled: true, product_id: 4 },
];

/** Shape expected by dashboard reportChart() */
export const DUMMY_REPORT_CHART = {
  categories: [
    { participant_category: 'Internal', total: 40 },
    { participant_category: 'External', total: 60 },
  ],
  genders: [
    { gender: 'Male', total: 50 },
    { gender: 'Female', total: 50 },
  ],
  origin_schools: times(10, (i) => ({
    origin_school: clip(`Asal ${i}`),
    total: 5 + i,
  })),
  year_levels: times(10, (i) => ({
    year_level_name: clip(`Tingkat ${i}`),
    total: Math.max(1, 15 - i),
  })),
  final_payments: { paid: 30, unpaid: 70, total: 100, total_payments: 450000000 },
  registration_payments: { paid: 60, unpaid: 40, total: 100, total_payments: 150000000 },
};

export function pagedMeta(total = DUMMY_LIST_COUNT, size = 50, offset = 0) {
  const safeSize = size || 50;
  return {
    page: {
      offset,
      size: safeSize,
      page_number: Math.floor(offset / safeSize) || 0,
      total_elements: total,
      total_pages: Math.ceil(total / safeSize) || 1,
    },
  };
}

/** Slice a list using request offset/size (query params or JSON body). */
export function pagedSlice<T>(items: T[], offset = 0, size = 50): { data: T[]; meta: ReturnType<typeof pagedMeta> } {
  const safeOffset = Math.max(0, Number(offset) || 0);
  const safeSize = Math.max(1, Number(size) || 50);
  return {
    data: items.slice(safeOffset, safeOffset + safeSize),
    meta: pagedMeta(items.length, safeSize, safeOffset),
  };
}

/** Payload for payment-detail-v2 modal (`/v1/candidates/:id/payments-v2`). */
export function buildDummyPaymentDetailV2(candidateId = 1) {
  const id = Number(candidateId) || 1;
  const paid = id % 2 === 0;
  const feeAmount = 15000000;
  const paidAmount = paid ? feeAmount : 5000000;
  const remaining = Math.max(0, feeAmount - paidAmount);

  return {
    registration_payment: [
      {
        registration_payment_id: id,
        registration_payment_method: 'Bank Transfer',
        registration_payment_holder_name: clip(`Ortu ${id}`),
        registration_payment_account_number: `123456789${id}`,
        registration_payment_amount: 500000,
        registration_payment_date: '2025-06-01T00:00:00.000Z',
        registration_payment_notes: clip('Biaya daftar'),
        registration_payment_confirmation: true,
        registration_payment_slip_pathfile: '',
        is_payment_gateway: false,
      },
    ],
    final_payments: [
      {
        final_payment_id: id,
        final_payment_method: 'Bank Transfer',
        final_holder_deposito_name: clip(`Ortu ${id}`),
        final_bank_account_number: `987654321${id}`,
        final_payment_amount: paidAmount,
        final_payment_date: '2025-08-15T00:00:00.000Z',
        final_payment_notes: clip('Cicilan 1'),
        final_payment_slip: null,
        final_payment_slip_pathfile: '',
        is_payment_gateway: false,
        confirmed: paid ? true : null,
        rejected: null,
        fee_names: clip('Uang Pangkal'),
        final_payment_items: [
          {
            fee_name: clip('Uang Pangkal'),
            amount: paidAmount,
          },
        ],
      },
      ...(paid
        ? []
        : [
            {
              final_payment_id: id + 1000,
              final_payment_method: 'Cash',
              final_holder_deposito_name: clip(`Ortu ${id}`),
              final_bank_account_number: null,
              final_payment_amount: 2500000,
              final_payment_date: '2025-09-01T00:00:00.000Z',
              final_payment_notes: clip('Menunggu verifikasi'),
              final_payment_slip: null,
              final_payment_slip_pathfile: '',
              is_payment_gateway: false,
              confirmed: null,
              rejected: null,
              fee_names: clip('SPP'),
              final_payment_items: [
                {
                  fee_name: clip('SPP'),
                  amount: 2500000,
                },
              ],
            },
          ]),
    ],
    fees: [
      {
        fee_name: clip('Uang Pangkal'),
        va_number: `8808${String(id).padStart(6, '0')}`,
        bank_code: 'BCA',
        total_amount: feeAmount,
        fee_amount: feeAmount,
        before_discount: feeAmount,
        total_discount: 0,
        total_payment: paidAmount,
        remaining,
        due_date: '2025-12-31T00:00:00.000Z',
        is_confirmed: paid,
        discounts: [],
      },
      {
        fee_name: clip('SPP Tahun 1'),
        va_number: `8809${String(id).padStart(6, '0')}`,
        bank_code: 'BCA',
        total_amount: 6000000,
        fee_amount: 6000000,
        before_discount: 6000000,
        total_discount: 500000,
        total_payment: paid ? 5500000 : 0,
        remaining: paid ? 0 : 5500000,
        due_date: '2026-01-15T00:00:00.000Z',
        is_confirmed: paid,
        discounts: [
          {
            discount_name: clip('Early Bird'),
            discount_type: false,
            discount_value: 500000,
          },
        ],
      },
    ],
    total_final_payment: paidAmount,
    total_remaining: remaining + (paid ? 0 : 5500000),
  };
}

export function ok<T>(data: T, meta?: any) {
  return { status: true, data, meta: meta || undefined, message: 'OK (dummy)' };
}

/** Tenant service envelope: consumers read `res.result.data`. */
export function okTenant<T>(data: T) {
  return { status: true, result: { data }, message: 'OK (dummy)' };
}

/** Clear every skr.dummy.* key and in-memory stores. */
export function clearAllDummyLocalStorage(): void {
  try {
    const keys: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith(LS_PREFIX)) {
        keys.push(key);
      }
    }
    keys.forEach((key) => localStorage.removeItem(key));
  } catch {
    // ignore
  }
  bankAccountStore = null;
  yearLevelStore = null;
  batchStore = null;
}
