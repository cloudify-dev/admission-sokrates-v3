import { MenuItem } from '../@theme/custom-nebular/menu-item';

export const MENU_ITEMS: MenuItem[] = [
  {
    title: 'Agreement',
    link: '/pages/admission/agreement',
    key: 'admission.agreement',
    task: 'ADMISSION_AGREEMENT_VIEW',
    icon: 'file-text-outline',
  },
  {
    title: 'Batch',
    link: '/pages/admission/batch',
    key: 'admission.batch',
    home: true,
    task: 'ADMISSION_BATCH_VIEW',
    icon: 'settings-outline',
  },
  {
    title: 'Register PPDB',
    link: '/pages/admission/information',
    key: 'admission.register_ppdb',
    task: 'ADMISSION_REGISTER_PPDB_VIEW',
    icon: 'plus-outline',
  },
  {
    title: 'Test Criteria',
    link: '/pages/admission/test-criteria',
    key: 'admission.test_criteria',
    task: 'ADMISSION_TEST_CRITERIA_VIEW',
    icon: 'checkmark-square-outline',
  },
  {
    title: 'Test Schedule',
    link: '/pages/admission/test-schedule',
    key: 'admission.test_schedule',
    task: 'ADMISSION_TEST_SCHEDULE_PERIOD_VIEW',
    icon: 'clipboard-outline',
  },
  {
    title: 'Test Attendance',
    link: '/pages/admission/test-attendance',
    key: 'admission.test_attendance',
    task: 'ADMISSION_TEST_ATTENDANCE_VIEW',
    icon: 'calendar-outline',
  },
  {
    title: 'Test Score',
    link: '/pages/admission/test-score',
    key: 'admission.test_score',
    task: 'ADMISSION_UPLOAD_TEST_SCORE_VIEW',
    icon: 'award-outline',
  },
  {
    title: 'Candidate',
    link: '/pages/admission/candidate',
    key: 'admission.candidate',
    task: 'ADMISSION_CANDIDATE_VIEW',
    icon: 'people-outline',
  },
  {
    title: 'Waiting List',
    link: '/pages/admission/waiting-list',
    key: 'admission.waiting_list',
    task: 'ADMISSION_WAITING_LIST_VIEW',
    icon: 'people-outline',
  },
  {
    title: 'Admission Fee Transaction',
    link: '/pages/admission/admission-fee-transaction',
    key: 'admission.admission_fee_transaction',
    task: 'ADMISSION_FEE_TRANSACTION_VIEW',
    icon: 'percent-outline',
  },
  {
    title: 'Report',
    link: '/pages/admission/report',
    key: 'admission.report',
    task: 'ADMISSION_REPORT_VIEW',
    icon: 'file-text-outline',
  },
  {
    title: 'Candidate Report',
    link: '/pages/admission/candidate-report',
    key: 'admission.candidate_report',
    task: 'ADMISSION_CANDIDATE_REPORT_VIEW',
    icon: 'file-text-outline',
  },
  {
    title: 'Discount',
    // link: '/pages/admission/discount',
    // task: 'ADMISSION_CANDIDATE_REPORT_VIEW',
    key: 'discount',
    icon: 'percent-outline',
    children: [
      {
        title: 'Master Discount',
        link: '/pages/admission/discount/master',
        key: 'master_discount',
        // task: 'SCHOOL_CALENDAR_VIEW',
      },
      {
        title: 'Mapping Discount',
        link: '/pages/admission/discount/mapping',
        key: 'mapping_discount',
        // task: 'SCHOOL_CALENDAR_VIEW',
      },
    ],
  },
  // {
  //   title: 'Admission',
  //   icon: 'person-add-outline',
  //   key: 'admission',
  //   home: true,
  //   children: [
  //
  //   ],
  // },
];
