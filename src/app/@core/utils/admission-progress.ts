/** Canonical admission pipeline ending at Completed (canceled excluded). */
export const ADMISSION_PROGRESS_STEPS = [
  'registration',
  'registration_payment',
  'test_schedule',
  'test_result',
  'store',
  'final_payment',
  'completed',
] as const;

export type AdmissionProgressStep = typeof ADMISSION_PROGRESS_STEPS[number];

export interface AdmissionProgress {
  current: number;
  total: number;
  percent: number;
  fraction: string;
  isCompleted: boolean;
}

const STEP_ALIASES: Record<string, AdmissionProgressStep> = {
  registration: 'registration',
  registration_payment: 'registration_payment',
  reg_payment: 'registration_payment',
  test_schedule: 'test_schedule',
  test_result: 'test_result',
  store: 'store',
  final_payment: 'final_payment',
  payment_final: 'final_payment',
  payment_final_waiting: 'final_payment',
  payment_final_confirmation_waiting: 'final_payment',
  completed: 'completed',
};

function normalizeStatus(status: string): string {
  return String(status || '')
    .trim()
    .toLowerCase()
    .replace(/[\s-]+/g, '_');
}

function resolveStep(status: string): AdmissionProgressStep | null {
  const key = normalizeStatus(status);
  if (!key || key.includes('cancel')) {
    return null;
  }
  if (STEP_ALIASES[key]) {
    return STEP_ALIASES[key];
  }
  const match = ADMISSION_PROGRESS_STEPS.find(
    (step) => key === step || key.startsWith(`${step}_`) || key.includes(step),
  );
  return match || null;
}

export function getAdmissionProgress(currentStatus: string): AdmissionProgress | null {
  const step = resolveStep(currentStatus);
  if (!step) {
    return null;
  }
  const current = ADMISSION_PROGRESS_STEPS.indexOf(step) + 1;
  const total = ADMISSION_PROGRESS_STEPS.length;
  const percent = Math.round((current / total) * 100);
  return {
    current,
    total,
    percent,
    fraction: `${current}/${total}`,
    isCompleted: step === 'completed',
  };
}
