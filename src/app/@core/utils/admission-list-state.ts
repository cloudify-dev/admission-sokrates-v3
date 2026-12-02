const ACTIVE_TAB_KEY = 'skr_admission_active_tab';
const LAST_CHECKED_KEY = 'skr_admission_last_checked_candidate';

const VALID_TABS = new Set([
  'all',
  'registration',
  'registration_payment',
  'test_schedule',
  'test_result',
  'store',
  'final_payment',
  'completed',
  'canceled',
]);

export interface AdmissionLastChecked {
  candidateId: number;
  page: number;
  tabId?: string | null;
  academicYear?: string | null;
  batchId?: any;
  schoolLocationId?: any;
  schoolLevelId?: any;
}

export function saveAdmissionActiveTab(tabId: string | null | undefined): void {
  if (!tabId || !VALID_TABS.has(tabId)) {
    return;
  }
  try {
    sessionStorage.setItem(ACTIVE_TAB_KEY, tabId);
  } catch {
    // ignore quota / private mode
  }
}

export function readAdmissionActiveTab(): string | null {
  try {
    const tabId = sessionStorage.getItem(ACTIVE_TAB_KEY);
    return tabId && VALID_TABS.has(tabId) ? tabId : null;
  } catch {
    return null;
  }
}

export function saveAdmissionLastChecked(payload: AdmissionLastChecked): void {
  if (!payload?.candidateId) {
    return;
  }
  try {
    sessionStorage.setItem(LAST_CHECKED_KEY, JSON.stringify(payload));
  } catch {
    // ignore quota / private mode
  }
}

export function readAdmissionLastChecked(): AdmissionLastChecked | null {
  try {
    const raw = sessionStorage.getItem(LAST_CHECKED_KEY);
    if (!raw) {
      return null;
    }
    const parsed = JSON.parse(raw) as AdmissionLastChecked;
    return parsed?.candidateId ? parsed : null;
  } catch {
    return null;
  }
}

export function isAdmissionLastChecked(
  candidateId: number | string | null | undefined,
  lastCheckedId: number | null | undefined,
): boolean {
  return (
    lastCheckedId != null &&
    candidateId != null &&
    Number(candidateId) === Number(lastCheckedId)
  );
}
