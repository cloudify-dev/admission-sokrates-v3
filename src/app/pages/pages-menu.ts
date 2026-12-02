import { MenuItem } from '../@theme/custom-nebular/menu-item';

export const MENU_ITEMS: MenuItem[] = [
  {
    title: 'Dashboard',
    link: '/pages/admission/dashboard',
    key: 'admission.dashboard',
    task: 'ADMISSION_REPORT_VIEW',
    icon: 'pie-chart-outline',
  },
  {
    title: 'Agreement',
    link: '/pages/admission/agreement',
    key: 'admission.agreement',
    task: 'ADMISSION_AGREEMENT_VIEW',
    icon: 'checkmark-circle-2-outline',
  },
  {
    title: 'Registration Form',
    link: '/pages/admission/registration-form',
    key: 'admission.registration_form',
    task: 'ADMISSION_CUSTOM_REGISTRATION_FORM_VIEW',
    icon: 'edit-2-outline',
  },
  // {
  //   title: 'Register PPDB Parent',
  //   link: '/pages/admission/registration/ppdb/parent',
  //   key: 'admission.register_ppdb_parent',
  //   task: 'ADMISSION_PARENT_REGISTRATION',
  //   icon: 'people-outline',
  // },
  {
    title: 'Register PPDB Parent', // V2
    link: '/pages/admission/registration/ppdb/parent-v2',
    key: 'admission.register_ppdb_parent',
    task: 'ADMISSION_PARENT_REGISTRATION',
    icon: 'person-add-outline',
  },
  {
    title: 'Batch',
    link: '/pages/admission/batch',
    key: 'admission.batch',
    home: true,
    task: 'ADMISSION_BATCH_VIEW',
    icon: 'layers-outline',
  },
  // {
  //   title: 'Register PPDB',
  //   link: '/pages/admission/information',
  //   key: 'admission.register_ppdb',
  //   task: 'ADMISSION_REGISTER_PPDB_VIEW',
  //   icon: 'plus-outline',
  // },
  // {
  //   title: 'Register PPDB', // V2
  //   link: '/pages/admission/information-v2',
  //   key: 'admission.register_ppdb',
  //   task: 'ADMISSION_REGISTER_PPDB_VIEW',
  //   icon: 'plus-outline',
  // },
  // {
  //   title: 'Test Criteria',
  //   link: '/pages/admission/test-criteria',
  //   key: 'admission.test_criteria',
  //   task: 'ADMISSION_TEST_CRITERIA_VIEW',
  //   icon: 'checkmark-square-outline',
  // },
  // {
  //   title: 'Test Schedule',
  //   link: '/pages/admission/test-schedule',
  //   key: 'admission.test_schedule',
  //   task: 'ADMISSION_TEST_SCHEDULE_PERIOD_VIEW',
  //   icon: 'clipboard-outline',
  // },
  // {
  //   title: 'Test Attendance',
  //   link: '/pages/admission/test-attendance',
  //   key: 'admission.test_attendance',
  //   task: 'ADMISSION_TEST_ATTENDANCE_VIEW',
  //   icon: 'calendar-outline',
  // },
  // {
  //   title: 'Test Score',
  //   link: '/pages/admission/test-score',
  //   key: 'admission.test_score',
  //   task: 'ADMISSION_UPLOAD_TEST_SCORE_VIEW',
  //   icon: 'award-outline',
  // },
  {
    title: 'Test',
    key: 'test',
    icon: 'award-outline',
    children: [
      {
        title: 'Test Criteria',
        link: '/pages/admission/test-criteria',
        key: 'test_criteria',
        task: 'ADMISSION_TEST_CRITERIA_VIEW',
        icon: 'checkmark-square-outline',
      },
      {
        title: 'Test Schedule',
        link: '/pages/admission/test-schedule',
        key: 'test_schedule',
        task: 'ADMISSION_TEST_SCHEDULE_PERIOD_VIEW',
        icon: 'calendar-outline',
      },
      {
        title: 'Test Attendance',
        link: '/pages/admission/test-attendance',
        key: 'test_attendance',
        task: 'ADMISSION_TEST_ATTENDANCE_VIEW',
        icon: 'checkmark-circle-outline',
      },
      {
        title: 'Test Score',
        link: '/pages/admission/test-score',
        key: 'test_score',
        task: 'ADMISSION_UPLOAD_TEST_SCORE_VIEW',
        icon: 'bar-chart-outline',
      },
    ],
  },
  // {
  //   title: 'Candidate',
  //   link: '/pages/admission/candidate',
  //   key: 'admission.candidate',
  //   task: 'ADMISSION_CANDIDATE_VIEW',
  //   icon: 'people-outline',
  // },
  {
    title: 'Candidate', // V2
    link: '/pages/admission/candidate-v2',
    key: 'admission.candidate',
    task: 'ADMISSION_CANDIDATE_VIEW',
    icon: 'people-outline',
  },
  {
    title: 'Transfer Candidate',
    // link: '/pages/admission/waiting-list',
    key: 'transfer_candidate',
    // task: 'ADMISSION_WAITING_LIST_VIEW',
    icon: 'swap-outline',
    children: [
      {
        title: 'Waiting List',
        link: '/pages/admission/transfer-candidate/waiting-list',
        key: 'waiting_list',
        task: 'ADMISSION_WAITING_LIST_VIEW',
        icon: 'clock-outline',
      },
      {
        title: 'Re-Register Candidate',
        link: '/pages/admission/transfer-candidate/re-register-candidate',
        key: 're_register_candidate',
        task: 'ADMISSION_RE_REGISTER_CANDIDATE_VIEW',
        icon: 'refresh-outline',
      },
    ],
  },
  // {
  //   title: 'Admission Fee Transaction',
  //   link: '/pages/admission/admission-fee-transaction',
  //   key: 'admission.admission_fee_transaction',
  //   task: 'ADMISSION_FEE_TRANSACTION_VIEW',
  //   icon: 'percent-outline',
  // },
  {
    title: 'Admission Fee Transaction', // V2
    link: '/pages/admission/admission-fee-transaction-v2',
    key: 'admission.admission_fee_transaction',
    task: 'ADMISSION_FEE_TRANSACTION_VIEW',
    icon: 'credit-card-outline',
  },
  {
    title: 'Bank Account',
    link: '/pages/admission/bank-account',
    key: 'admission.bank_account',
    task: 'ADMISSION_BANK_ACCOUNT_VIEW',
    icon: 'briefcase-outline',
  },
  {
    title: 'Discount',
    // link: '/pages/admission/discount',
    // task: 'ADMISSION_DISCOUNT',
    key: 'discount',
    icon: 'pricetags-outline',
    children: [
      {
        title: 'Master Discount',
        link: '/pages/admission/discount/master',
        key: 'master_discount',
        task: 'ADMISSION_DISCOUNT_MASTER_VIEW',
        icon: 'pricetag-outline',
      },
      // {
      //   title: 'Mapping Discount',
      //   link: '/pages/admission/discount/mapping',
      //   key: 'mapping_discount',
      //   task: 'ADMISSION_DISCOUNT_MAPPING_VIEW',
      // },
      {
        title: 'Mapping Discount', // V2
        link: '/pages/admission/discount/mapping-v2',
        key: 'mapping_discount',
        task: 'ADMISSION_DISCOUNT_MAPPING_VIEW',
        icon: 'map-outline',
      },
      // {
      //   title: 'Discount Approval',
      //   link: '/pages/admission/discount/approval',
      //   key: 'discount_approval',
      //   task: 'ADMISSION_DISCOUNT_APPROVAL_VIEW',
      // },
      {
        title: 'Discount Approval', // V2
        link: '/pages/admission/discount/approval-v2',
        key: 'discount_approval',
        task: 'ADMISSION_DISCOUNT_APPROVAL_VIEW',
        icon: 'checkmark-circle-2-outline',
      },
    ],
  },
  {
    title: 'Error Lookup',
    link: '/pages/admission/error-lookup',
    key: 'admission.error_lookup',
    task: 'SUPERADMIN_LOOKUP_ERROR',
    icon: 'search-outline',
  },
  // {
  //   title: 'Report',
  //   link: '/pages/admission/report',
  //   key: 'admission.report',
  //   task: 'ADMISSION_REPORT_VIEW',
  //   icon: 'file-text-outline',
  // },
  // {
  //   title: 'Candidate Report',
  //   link: '/pages/admission/candidate-report',
  //   key: 'admission.candidate_report',
  //   task: 'ADMISSION_CANDIDATE_REPORT_VIEW',
  //   icon: 'file-text-outline',
  // },
  // {
  //   title: 'Report',
  //   // key: 'admission.report',
  //   icon: 'file-text-outline',
  //   children: [
  //     {
  //       title: 'Summary Report',
  //       link: '/pages/admission/report/admission',
  //       // key: 'admission.current_report',
  //       task: 'ADMISSION_REPORT_VIEW',
  //     },
  //     {
  //       title: 'Candidate Report',
  //       link: '/pages/admission/report/candidate',
  //       // key: 'admission.candidate_report',
  //       task: 'ADMISSION_CANDIDATE_REPORT_VIEW',
  //     },
  //   ],
  // },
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
