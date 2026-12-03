(self["webpackChunksokrates_admission_frontend"] = self["webpackChunksokrates_admission_frontend"] || []).push([["default-src_app_core_api_academic_service_ts-src_app_theme_components_select-options_school-l-b17358"],{

/***/ 99013:
/*!***********************************************!*\
  !*** ./src/app/@core/api/academic.service.ts ***!
  \***********************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AcademicService": function() { return /* binding */ AcademicService; }
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common/http */ 31887);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 29535);
/* harmony import */ var _utils_config_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils/config.service */ 95698);
/* harmony import */ var _utils_local_storage_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../utils/local-storage.service */ 74216);
/* harmony import */ var _api_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./api.service */ 66948);
/* harmony import */ var _master_data_cache_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./master-data-cache.service */ 92668);







class AcademicService {
    constructor(http, router, configService, localStorageService, apiService, masterDataCacheService) {
        this.http = http;
        this.router = router;
        this.configService = configService;
        this.localStorageService = localStorageService;
        this.apiService = apiService;
        this.masterDataCacheService = masterDataCacheService;
        this.service = 'academic-http';
        this.basePathAPI = '/api/v2';
        this.basePathAuthless = '/authless/v2';
    }
    // SCHOOL
    // MASTER
    // PATHWAY
    schoolMasterGetPathwayList(params, real = false) {
        return this.apiService.get(this.service, `${this.basePathAPI}/master/pathways`, params, true, real);
    }
    schoolMasterGetPathwayDetail(id) {
        return this.apiService.get(this.service, `${this.basePathAPI}/master/pathways/${id}`);
    }
    schoolMasterUpdatePathway(id, data) {
        return this.apiService.patch(this.service, `${this.basePathAPI}/master/pathways/${id}`, data);
    }
    schoolMasterCreatePathway(data) {
        return this.apiService.put(this.service, `${this.basePathAPI}/master/pathways`, data);
    }
    schoolMasterDeletePathway(id) {
        return this.apiService.delete(this.service, `${this.basePathAPI}/master/pathways/${id}`);
    }
    // PERIOD
    schoolMasterGetPeriodList(params, real = false) {
        return this.apiService.get(this.service, `${this.basePathAPI}/master/periods`, params, true, real);
    }
    schoolMasterGetPeriodDetail(id) {
        return this.apiService.get(this.service, `${this.basePathAPI}/master/periods/${id}`);
    }
    schoolMasterUpdatePeriod(id, data) {
        return this.apiService.patch(this.service, `${this.basePathAPI}/master/periods/${id}`, data);
    }
    schoolMasterCreatePeriod(data) {
        return this.apiService.put(this.service, `${this.basePathAPI}/master/periods`, data);
    }
    schoolMasterDeletePeriod(id) {
        return this.apiService.delete(this.service, `${this.basePathAPI}/master/periods/${id}`);
    }
    // SCHOOL LEVEL
    masterSchoolLevelList(params, real = false) {
        return this.apiService.get(this.service, `${this.basePathAPI}/master/school-levels`, params, true, real);
    }
    masterSchoolLevelDetail(id) {
        return this.apiService.get(this.service, `${this.basePathAPI}/master/school-levels/${id}`);
    }
    masterSchoolLevelCreate(data) {
        return this.apiService.put(this.service, `${this.basePathAPI}/master/school-levels`, data);
    }
    masterSchoolLevelUpdate(id, data) {
        return this.apiService.patch(this.service, `${this.basePathAPI}/master/school-levels/${id}`, data);
    }
    masterSchoolLevelDelete(id) {
        return this.apiService.delete(this.service, `${this.basePathAPI}/master/school-levels/${id}`);
    }
    // SUBJECT
    schoolMasterSubjectCreate(data) {
        return this.apiService.put(this.service, `${this.basePathAPI}/master/subjects`, data);
    }
    schoolMasterSubjectDetail(id) {
        return this.apiService.get(this.service, `${this.basePathAPI}/master/subjects/${id}`);
    }
    schoolMasterSubjectUpdate(id, data) {
        return this.apiService.patch(this.service, `${this.basePathAPI}/master/subjects/${id}`, data);
    }
    schoolMasterSubjectList(params, real = false) {
        return this.apiService.get(this.service, `${this.basePathAPI}/master/subjects`, params, true, real);
    }
    schoolMasterSubjectCheck(id) {
        return this.apiService.get(this.service, `${this.basePathAPI}/master/subjects/${id}/check`);
    }
    schoolMasterSubjectDelete(id) {
        return this.apiService.delete(this.service, `${this.basePathAPI}/master/subjects/${id}`);
    }
    // YEAR LEVEL
    masterYearLevelList(params, real = false) {
        return this.apiService.get(this.service, `${this.basePathAPI}/master/year-levels`, params, true, real);
    }
    masterYearLevelDetail(id) {
        return this.apiService.get(this.service, `${this.basePathAPI}/master/year-levels/${id}`);
    }
    masterYearLevelCreate(data) {
        return this.apiService.put(this.service, `${this.basePathAPI}/master/year-levels`, data);
    }
    masterYearLevelUpdate(id, data) {
        return this.apiService.patch(this.service, `${this.basePathAPI}/master/year-levels/${id}`, data);
    }
    masterYearLevelDelete(id) {
        return this.apiService.delete(this.service, `${this.basePathAPI}/master/year-levels/${id}`);
    }
    // SCHOOL-MAPPING
    getAcademicData(params) {
        return this.apiService.get(this.service, `${this.basePathAPI}/school-mappings`, params);
    }
    getAcademicDataDetail(params) {
        return this.apiService.get(this.service, `${this.basePathAPI}/school-mappings/${params}`, params);
    }
    saveAcademicData(academicData) {
        return this.apiService.put(this.service, `${this.basePathAPI}/school-mappings`, academicData);
    }
    academicDataExportExcel(params) {
        return this.apiService.get(this.service, `${this.basePathAPI}/school-mappings/excel`, params, true, false, {
            responseType: 'blob',
        });
    }
    updateAcademicData(params) {
        return this.apiService.patch(this.service, `${this.basePathAPI}/school-mappings`, params);
    }
    deleteAcademicData(params) {
        return this.apiService.delete(this.service, `${this.basePathAPI}/school-mappings/${params.id}/${params.name}`);
    }
    deleteAcademicDataBySchoolId(schoolId) {
        return this.apiService.delete(this.service, `${this.basePathAPI}/school-mappings/${schoolId}`);
    }
    // SCHOOL-SETTING
    // ACADEMIC-CALENDAR
    getAcademicCalendarList(param) {
        return this.apiService.get(this.service, `${this.basePathAPI}/academic-calendars`, param);
    }
    checkAcademicCalendar(params) {
        return this.apiService.post(this.service, `${this.basePathAPI}/academic-calendars/check`, params);
    }
    academicCalendarExportExcel(params) {
        return this.apiService.get(this.service, `${this.basePathAPI}/academic-calendars/excel`, params, true, false, {
            responseType: 'blob',
        });
    }
    getAcademicYears() {
        return this.masterDataCacheService.getCachedData('academic_years', () => this.apiService.get(this.service, `${this.basePathAPI}/academic-calendars/select`));
    }
    getCurrentAcademicYear() {
        return this.masterDataCacheService.getCachedData('academic_current_year', () => this.apiService.get(this.service, `${this.basePathAPI}/academic-calendars/current`));
    }
    saveAcademicCalendar(data) {
        return this.apiService.post(this.service, `${this.basePathAPI}/academic-calendars`, data);
    }
    getAcademicCalendarDetail(params) {
        return this.apiService.get(this.service, `${this.basePathAPI}/academic-calendars/${params}`);
    }
    updateAcademicCalendar(data) {
        return this.apiService.patch(this.service, `${this.basePathAPI}/academic-calendars`, data);
    }
    deleteAcademicCalendar(academicCalendarId) {
        return this.apiService.delete(this.service, `${this.basePathAPI}/academic-calendars/${academicCalendarId}`);
    }
    // SUBJECT
    schoolSettingSubjectExportExcel(params) {
        return this.apiService.get(this.service, `${this.basePathAPI}/subjects/excel`, params, true, false, {
            responseType: 'blob',
        });
    }
    schoolSettingSubjectList(params, real = false) {
        return this.apiService.get(this.service, `${this.basePathAPI}/subjects`, params, true);
    }
    schoolSettingSubjectSave(data) {
        return this.apiService.put(this.service, `${this.basePathAPI}/subjects`, data);
    }
    schoolSettingSubjectAddFromExisting(data) {
        return this.apiService.put(this.service, `${this.basePathAPI}/subjects/existing`, data);
    }
    schoolSettingSubjectDetail(subject_id) {
        return this.apiService.get(this.service, `${this.basePathAPI}/subjects/${subject_id}`);
    }
    schoolSettingSubjectUpdate(subject_id, data) {
        return this.apiService.patch(this.service, `${this.basePathAPI}/subjects/${subject_id}`, data);
    }
    schoolSettingSubjectDelete(subject_id) {
        return this.apiService.delete(this.service, `${this.basePathAPI}/subjects/${subject_id}`);
    }
    // SCHOOL-SCHEDULING
    // CLASS-ALLOCATION
    getFilteredClassesPaged(param) {
        return this.apiService.get(this.service, `${this.basePathAPI}/classes`, param);
    }
    getClasses(params) {
        return this.apiService.get(this.service, `${this.basePathAPI}/classes`, params);
    }
    generateStudents(param) {
        return this.apiService.post(this.service, `${this.basePathAPI}/classes/generate-students`, param);
    }
    saveClass(data) {
        return this.apiService.put(this.service, `${this.basePathAPI}/classes`, data);
    }
    updateClass(data, id) {
        return this.apiService.patch(this.service, `${this.basePathAPI}/classes/${id}`, data);
    }
    deleteClass(id) {
        return this.apiService.delete(this.service, `${this.basePathAPI}/classes/${id}`);
    }
    classAllocationExportExcel(params) {
        return this.apiService.get(this.service, `${this.basePathAPI}/classes/excel`, params, true, false, {
            responseType: 'blob',
        });
    }
    getClassAllocationDetail(classId) {
        return this.apiService.get(this.service, `${this.basePathAPI}/classes/${classId}`);
    }
    classMigrate(data) {
        return this.apiService.post(this.service, `${this.basePathAPI}/classes/classes/migrate`, data);
    }
    // SPECIAL-SUBJECT-ALLOCATION
    getSpecialSubjectAllocationListFiltered(params, real = false) {
        return this.apiService.get(this.service, `${this.basePathAPI}/special-subject-allocations/filtered`, params, true);
    }
    getSpecialSubjectAllocationDetail(params) {
        return this.apiService.get(this.service, `${this.basePathAPI}/special-subject-allocations/${params.staff_id}/${params.subject_id}/${params.class_name}`);
    }
    getSpecialSubjectAllocationOptionList(params) {
        return this.apiService.get(this.service, `${this.basePathAPI}/special-subject-allocations/select`, params);
    }
    createSpecialSubjectAllocation(data) {
        return this.apiService.put(this.service, `${this.basePathAPI}/special-subject-allocations`, data);
    }
    createExistingSpecialSubjectAllocation(data) {
        return this.apiService.put(this.service, `${this.basePathAPI}/special-subject-allocations/existing`, data);
    }
    specialSubjectExportExcel(params) {
        return this.apiService.get(this.service, `${this.basePathAPI}/special-subject-allocations/excel`, params, true, false, {
            responseType: 'blob',
        });
    }
    updateSpecialSubjectAllocation(data, params) {
        return this.apiService.patch(this.service, `${this.basePathAPI}/special-subject-allocations/${params.staff_id}/${params.subject_id}/${params.class_name}`, data);
    }
    deleteSpecialSubjectAllocation(data) {
        return this.apiService.delete(this.service, `${this.basePathAPI}/special-subject-allocations/${data.staff_id}/${data.subject_id}/${data.class_name}`);
    }
    generateStudentsForSpecialSubjectAllocation(data) {
        return this.apiService.post(this.service, `${this.basePathAPI}/special-subject-allocations/generate`, data);
    }
    // TEACHER-SUBJECT
    teacherSubjectList(params) {
        return this.apiService.post(this.service, `${this.basePathAPI}/teacher-subjects`, params);
    }
    teacherSubjectDetail(teacher_subject_id) {
        return this.apiService.get(this.service, `${this.basePathAPI}/teacher-subjects/${teacher_subject_id}`);
    }
    teacherSubjectCreate(data) {
        return this.apiService.put(this.service, `${this.basePathAPI}/teacher-subjects`, data);
    }
    teacherSubjectCreateExisting(data) {
        return this.apiService.put(this.service, `${this.basePathAPI}/teacher-subjects/existing`, data);
    }
    teacherSubjectUpdate(teacher_subject_id, data) {
        return this.apiService.patch(this.service, `${this.basePathAPI}/teacher-subjects/${teacher_subject_id}`, data);
    }
    teacherSubjectDelete(teacher_subject_id) {
        return this.apiService.delete(this.service, `${this.basePathAPI}/teacher-subjects/${teacher_subject_id}`);
    }
    teacherSubjectExportExcel(params) {
        return this.apiService.post(this.service, `${this.basePathAPI}/teacher-subjects/excel`, params, true, false, {
            responseType: 'blob',
        });
    }
    filteredTeacherSelectOption(params) {
        return this.apiService.get(this.service, `${this.basePathAPI}/teacher-subjects/select/filtered`, params);
    }
    teacherSelectOption(params) {
        return this.apiService.get(this.service, `${this.basePathAPI}/teacher-subjects/select`, params);
    }
    // AUTHLESS
    getAuthlessFilteredSchoolLevelAndLocations(params) {
        const url = this.configService.getApiUrl(this.service, `${this.basePathAuthless}/school-level-relations/internal/filtered`);
        return this.http.post(url, params);
    }
    // UTILITIES
    // ACADEMIC
    // CLASS
    selectClass(params) {
        return this.apiService.get(this.service, `${this.basePathAPI}/classes/select`, params);
    }
    classGetStudents(classId) {
        return this.apiService.get(this.service, `${this.basePathAPI}/classes/${classId}/students`);
    }
    classesGetStudents(classIds) {
        return this.apiService.post(this.service, `${this.basePathAPI}/classes/students`, classIds);
    }
    getStudentClassMember(id) {
        return this.apiService.get(this.service, `${this.basePathAPI}/classes/${id}/students`);
    }
    classNameCheck(data) {
        return this.apiService.post(this.service, `${this.basePathAPI}/classes/name/check`, data);
    }
    getClassSelectOptions(data) {
        return this.apiService.post(this.service, `${this.basePathAPI}/classes/select-option-students`, data);
    }
    // SUBJECT
    checkSubject(params) {
        return this.apiService.post(this.service, `${this.basePathAPI}/subjects/check`, params);
    }
    subjectSelectOption(params) {
        return this.apiService.get(this.service, `${this.basePathAPI}/subjects/select`, params);
    }
    schoolSettingMasterSubjectsList() {
        return this.apiService.get(this.service, `${this.basePathAPI}/subjects/master/select`);
    }
    // redundant dengan schoolSettingMasterSubjectsList
    getFilteredMasterSubjects(param) {
        return this.apiService.get(this.service, `${this.basePathAPI}/subjects/master/select`, param);
    }
    // PATHWAY
    getPathways() {
        return this.apiService.get(this.service, `${this.basePathAPI}/pathways`);
    }
    getPathwaysFiltered(params) {
        return this.apiService.get(this.service, `${this.basePathAPI}/pathways/filtered`, params);
    }
    getFilteredPathways(params) {
        return this.apiService.get(this.service, `${this.basePathAPI}/pathways/filtered`, params);
    }
    // PERIOD
    getPeriodByAcademicYear(params) {
        return this.apiService.post(this.service, `${this.basePathAPI}/periods/filtered`, params);
    }
    getPeriodGroups() {
        return this.apiService.get(this.service, `${this.basePathAPI}/periods/groups`);
    }
    // SCHOOL
    getFilteredSchools(params) {
        return this.apiService.post(this.service, `${this.basePathAPI}/schools`, params);
    }
    // SCHOOL LEVEL
    getAllSchoolLevels(params) {
        return this.apiService.get(this.service, `${this.basePathAPI}/school-levels/all`, params);
    }
    getFilteredSchoolLevels(params) {
        return this.apiService.post(this.service, `${this.basePathAPI}/school-levels`, params);
    }
    // SCHOOL LOCATION
    getFilteredSchoolLevelRelations() {
        return this.apiService.get(this.service, `${this.basePathAPI}/school-level-relations/select`);
    }
    getSchoolLocations(params) {
        return this.apiService.get(this.service, `${this.basePathAPI}/school-locations`, params);
    }
    // SCHOOL LEVEL RELATION
    getFilteredSchoolLevelAndLocations(param) {
        return this.apiService.post(this.service, `${this.basePathAPI}/school-level-relations/locations`, param);
    }
    // YEAR LEVEL
    getFilteredRelationsYearLevels(param) {
        return this.apiService.post(this.service, `${this.basePathAPI}/year-levels/filtered-relations`, param);
    }
    getFirstYearLevelOrderNumbers(params) {
        return this.apiService.get(this.service, `${this.basePathAPI}/year-levels/ordered`, params);
    }
    getYearLevels() {
        return this.apiService.get(this.service, `${this.basePathAPI}/year-levels`);
    }
    getFilteredYearLevels(param) {
        return this.apiService.post(this.service, `${this.basePathAPI}/year-levels/filtered`, param);
    }
    // ADMISSION
    getAdmissionRegistrationSchools() {
        return this.apiService.get(this.service, `${this.basePathAPI}/admissions/school-level-relations/filtered`);
    }
    admissionSchoolDestinations() {
        return this.apiService.get(this.service, `${this.basePathAPI}/admissions/school-level-relations/destinations`);
    }
    // ATTENDANCE
    getCurrentDayAcademicYear() {
        return this.apiService.get(this.service, `${this.basePathAPI}/attendances/current`);
    }
    subjectSelectAttendanceSession(params) {
        return this.apiService.get(this.service, `${this.basePathAPI}/attendances/subjects/attendance-sessions`, params);
    }
    classSelectAttendanceSession(params) {
        return this.apiService.get(this.service, `${this.basePathAPI}/attendances/classes/attendance-sessions/select`, params);
    }
    academicStartEndDate(params) {
        return this.apiService.get(this.service, `${this.basePathAPI}/attendances/date`, params);
    }
    academicCalendarManagementReportAttendanceSummary(classId) {
        return this.apiService.get(this.service, `${this.basePathAPI}/attendances/${classId}`);
    }
    // EXCUL
    selectClassMasterExcul(params) {
        return this.apiService.get(this.service, `${this.basePathAPI}/exculs/classes`, params);
    }
    getExculParticipants(params) {
        return this.apiService.get(this.service, `${this.basePathAPI}/exculs/classes/participants`, params);
    }
    // MANAGEMENT
    getTotalStudents(params, real = false) {
        return this.apiService.get(this.service, `${this.basePathAPI}/managements/total-students`, params, true, real);
    }
    exportTotalStudents(params, real = false) {
        return this.apiService.get(this.service, `${this.basePathAPI}/managements/total-students/excel`, params, true, false, {
            responseType: 'blob',
        });
    }
    getStudentInternships(params, real = false) {
        return this.apiService.get(this.service, `${this.basePathAPI}/managements/student-internship-report`, params, true, real);
    }
    exportStudentInternships(params, real = false) {
        return this.apiService.get(this.service, `${this.basePathAPI}/managements/student-internship-report/excel`, params, true, false, {
            responseType: 'blob',
        });
    }
    getStudentAchievement(params, real = false) {
        return this.apiService.get(this.service, `${this.basePathAPI}/managements/student-achievement-report`, params, true, real);
    }
    exportStudentAchievement(params, real = false) {
        return this.apiService.get(this.service, `${this.basePathAPI}/managements/student-achievement-report/excel`, params, true, false, {
            responseType: 'blob',
        });
    }
    getUsernameStudentAndParent(params, real = false) {
        return this.apiService.get(this.service, `${this.basePathAPI}/managements/list-of-username`, params, true, real);
    }
    exportUsernameStudentAndParent(params, real = false) {
        return this.apiService.get(this.service, `${this.basePathAPI}/managements/list-of-username/excel`, params, true, false, {
            responseType: 'blob',
        });
    }
    // SCORING
    scoringTeacherCommentStudents(params) {
        return this.apiService.get(this.service, `${this.basePathAPI}/scorings/classes/teacher-comments/students`, params);
    }
    teacherCommentSubjects(params) {
        return this.apiService.get(this.service, `${this.basePathAPI}/scorings/subjects/teacher-comments`, params);
    }
    getSpecialSubjectStudents(params) {
        return this.apiService.get(this.service, `${this.basePathAPI}/scorings/special-subject-allocations/students`, params);
    }
    // STUDENT
    subjectFilteredStudent(params) {
        return this.apiService.get(this.service, `${this.basePathAPI}/students/subjects/students`, params);
    }
}
AcademicService.ɵfac = function AcademicService_Factory(t) { return new (t || AcademicService)(_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_5__.HttpClient), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵinject"](_angular_router__WEBPACK_IMPORTED_MODULE_6__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵinject"](_utils_config_service__WEBPACK_IMPORTED_MODULE_0__.ConfigService), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵinject"](_utils_local_storage_service__WEBPACK_IMPORTED_MODULE_1__.LocalStorageService), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵinject"](_api_service__WEBPACK_IMPORTED_MODULE_2__.ApiService), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵinject"](_master_data_cache_service__WEBPACK_IMPORTED_MODULE_3__.MasterDataCacheService)); };
AcademicService.ɵprov = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineInjectable"]({ token: AcademicService, factory: AcademicService.ɵfac, providedIn: 'root' });


/***/ }),

/***/ 23414:
/*!*************************************************************************************************************************************!*\
  !*** ./src/app/@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.component.ts ***!
  \*************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SchoolLevelAndLocationFilteredComponent": function() { return /* binding */ SchoolLevelAndLocationFilteredComponent; }
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! tslib */ 65353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _core_data_code__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../@core/data/code */ 93605);
/* harmony import */ var _core_api_admission_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../@core/api/admission.service */ 78891);
/* harmony import */ var _nebular_theme__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @nebular/theme */ 53881);
/* harmony import */ var _core_utils_local_storage_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../@core/utils/local-storage.service */ 74216);
/* harmony import */ var _core_api_auth_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../@core/api/auth.service */ 20586);
/* harmony import */ var _core_utils_config_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../@core/utils/config.service */ 95698);
/* harmony import */ var _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @ng-select/ng-select */ 21499);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/forms */ 93324);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @ngx-translate/core */ 81633);












const _c0 = ["selectSchoolLevelAndLocationFiltered"];
function SchoolLevelAndLocationFilteredComponent_ng_template_4_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](0);
} if (rf & 2) {
    const item_r3 = ctx.item;
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", item_r3.school_name || "Unnamed group", " ");
} }
function SchoolLevelAndLocationFilteredComponent_ng_template_5_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](0);
} if (rf & 2) {
    const item_r4 = ctx.item;
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", item_r4.school_short_name || "Unnamed value", " ");
} }
class SchoolLevelAndLocationFilteredComponent {
    constructor(
    // private academicService: AcademicService,
    admissionService, toastr, ref, localStorageService, authService, config) {
        this.admissionService = admissionService;
        this.toastr = toastr;
        this.ref = ref;
        this.localStorageService = localStorageService;
        this.authService = authService;
        this.config = config;
        this.loading = false;
        this.isMultiplePeriod = false;
        this.periodIds = [];
        this.shape = 'Rectangle';
        this.isEdit = false;
        this.size = 'medium';
        this.placeholder = 'other.menu_admission.batch.add.school_location';
        this.all = false;
        this.multiple = false;
        this.groupBy = 'school_name';
        this.isDisabled = false;
        this.academicYear = null;
        this.periodId = null;
        this.angkatan = null;
        this.schoolLevelId = null;
        this.schoolLocationId = null;
        this.location = false;
        this.usingLocalStorage = true;
        this.localStorageName = 'client.select_school_level_and_location_filtered';
        this.isReadOnly = false;
        this.skipUserAccessValidation = false;
        this.schoolLevelAndLocationChanged = new _angular_core__WEBPACK_IMPORTED_MODULE_5__.EventEmitter();
        this.open = new _angular_core__WEBPACK_IMPORTED_MODULE_5__.EventEmitter();
        this.selectedItem = null;
        this.items = [];
        this.text = false;
        this.container = null;
    }
    ngOnInit() {
        if (this.location === true) {
            this.text = true;
        }
        this.getFilteredSchoolLevelAndLocations();
    }
    onChangeSelected() {
        if (!this.selectedItem) {
            this.selectedItem = null;
            this.schoolLevelAndLocationChanged.emit(null);
            this.onClearLocalStorage();
            return;
        }
        this.schoolLevelAndLocationChanged.emit(this.selectedItem);
        this.onSaveLocalStorage();
    }
    getFilteredSchoolLevelAndLocations() {
        if (this.isDisabled) {
            return;
        }
        this.loading = true;
        if (this.subscriber) {
            this.subscriber.unsubscribe();
        }
        this.subscriber = this.admissionService
            .getAdmissionFilteredSchoolLevelAndLocations({
            academic_year: this.academicYear,
            is_multiple_period: this.isMultiplePeriod,
            period_id: this.periodId,
            period_ids: this.periodIds,
            angkatan: this.angkatan,
            skip_user_access_validation: this.skipUserAccessValidation,
        })
            .subscribe((res) => (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__awaiter)(this, void 0, void 0, function* () {
            if (res.status) {
                if (!this.skipUserAccessValidation) {
                    this.items = yield this.authService.filterItemsByUserAccess(res.data);
                }
                else {
                    this.items = res.data;
                }
                if (this.schoolLevelId && this.schoolLocationId) {
                    this.selectedItem = this.items.find((school_location) => +school_location.school_level_id === +this.schoolLevelId &&
                        +school_location.school_location_id === +this.schoolLocationId);
                    this.onChangeSelected();
                }
                else if (this.schoolLocationId) {
                    this.selectedItem = this.items.find((school_location) => +school_location.school_location_id === +this.schoolLocationId);
                    this.onChangeSelected();
                }
                else {
                    this.onCheckLocalStorage();
                }
            }
            else {
                this.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
            }
            this.loading = false;
            this.ref.detectChanges();
        }), (err) => {
            this.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
            this.loading = false;
            this.ref.detectChanges();
        });
    }
    onCheckLocalStorage() {
        if (!this.localStorageName || !this.usingLocalStorage) {
            return;
        }
        const val = this.config.getConfig(this.localStorageName);
        if (!val) {
            return;
        }
        const val_json = JSON.parse(val);
        this.selectedItem = this.items.find((school_location) => +school_location.school_level_id === +val_json.school_level_id &&
            +school_location.school_location_id === +val_json.school_location_id);
        if (!this.selectedItem) {
            this.loading = false;
            this.ref.detectChanges();
        }
        this.onChangeSelected();
        this.loading = false;
        this.ref.detectChanges();
    }
    onSaveLocalStorage() {
        if (!this.usingLocalStorage || !this.selectedItem) {
            return;
        }
        this.config.setConfig(this.localStorageName, JSON.stringify({
            school_level_id: +this.selectedItem.school_level_id,
            school_location_id: +this.selectedItem.school_location_id,
        }));
    }
    onClearLocalStorage() {
        if (!this.usingLocalStorage) {
            return;
        }
        this.config.unsetConfig(this.localStorageName);
    }
    ngOnChanges(changes) {
        if (this.isDisabled) {
            return;
        }
        this.selectedItem = null;
        if (changes.academicYear ||
            changes.periodId ||
            changes.isMultiplePeriod ||
            changes.schoolLocationId ||
            changes.schoolLevelId ||
            changes.isDisabled ||
            changes.periodIds) {
            if (this.items.length > 0) {
                this.selectedItem = this.items.find((school_location) => +school_location.school_level_id === +this.schoolLevelId &&
                    +school_location.school_location_id === +this.schoolLocationId);
                this.onChangeSelected();
            }
            else {
                this.getFilteredSchoolLevelAndLocations();
            }
            return;
        }
        this.schoolLevelAndLocationChanged.emit(null);
    }
    onOpen() {
        if (this.selectedItem) {
            const keys = Object.keys(this.selectedItem);
            this.open.emit(keys);
        }
    }
}
SchoolLevelAndLocationFilteredComponent.ɵfac = function SchoolLevelAndLocationFilteredComponent_Factory(t) { return new (t || SchoolLevelAndLocationFilteredComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_core_api_admission_service__WEBPACK_IMPORTED_MODULE_1__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_7__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_5__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_core_utils_local_storage_service__WEBPACK_IMPORTED_MODULE_2__.LocalStorageService), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_core_api_auth_service__WEBPACK_IMPORTED_MODULE_3__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_core_utils_config_service__WEBPACK_IMPORTED_MODULE_4__.ConfigService)); };
SchoolLevelAndLocationFilteredComponent.ɵcmp = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineComponent"]({ type: SchoolLevelAndLocationFilteredComponent, selectors: [["skr-select-school-level-and-location-filtered"]], viewQuery: function SchoolLevelAndLocationFilteredComponent_Query(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵviewQuery"](_c0, 5);
    } if (rf & 2) {
        let _t;
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵloadQuery"]()) && (ctx.selectSchoolLevelAndLocationFiltered = _t.first);
    } }, inputs: { isMultiplePeriod: "isMultiplePeriod", periodIds: "periodIds", shape: "shape", isEdit: "isEdit", size: "size", placeholder: "placeholder", all: "all", multiple: "multiple", groupBy: "groupBy", isDisabled: "isDisabled", academicYear: "academicYear", periodId: "periodId", angkatan: "angkatan", schoolLevelId: "schoolLevelId", schoolLocationId: "schoolLocationId", location: "location", usingLocalStorage: "usingLocalStorage", localStorageName: "localStorageName", isReadOnly: "isReadOnly", skipUserAccessValidation: "skipUserAccessValidation" }, outputs: { schoolLevelAndLocationChanged: "schoolLevelAndLocationChanged", open: "open" }, features: [_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵNgOnChangesFeature"]], decls: 6, vars: 14, consts: [["bindLabel", "school_short_name", 3, "ngModel", "disabled", "items", "loading", "multiple", "selectableGroup", "groupBy", "placeholder", "readonly", "change", "open", "ngModelChange"], ["selectSchoolLevelAndLocationFiltered", ""], ["ng-optgroup-tmp", ""], ["ng-option-tmp", ""]], template: function SchoolLevelAndLocationFilteredComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "ng-select", 0, 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("change", function SchoolLevelAndLocationFilteredComponent_Template_ng_select_change_0_listener() { return ctx.onChangeSelected(); })("open", function SchoolLevelAndLocationFilteredComponent_Template_ng_select_open_0_listener() { return ctx.onOpen(); })("ngModelChange", function SchoolLevelAndLocationFilteredComponent_Template_ng_select_ngModelChange_0_listener($event) { return ctx.selectedItem = $event; });
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](2, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](3, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](4, SchoolLevelAndLocationFilteredComponent_ng_template_4_Template, 1, 1, "ng-template", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](5, SchoolLevelAndLocationFilteredComponent_ng_template_5_Template, 1, 1, "ng-template", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpropertyInterpolate2"]("placeholder", "", _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](2, 10, ctx.all ? "main.all" : "main.select"), " ", _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](3, 12, ctx.placeholder), "");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngModel", ctx.selectedItem)("disabled", ctx.isDisabled || ctx.isEdit)("items", ctx.items)("loading", ctx.loading)("multiple", ctx.multiple)("selectableGroup", false)("groupBy", ctx.groupBy)("readonly", ctx.isReadOnly);
    } }, directives: [_ng_select_ng_select__WEBPACK_IMPORTED_MODULE_8__.NgSelectComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.NgModel, _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_8__["ɵg"], _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_8__["ɵf"]], pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_10__.TranslatePipe], styles: [".ng-select.ng-select-opened[_ngcontent-%COMP%] > .ng-select-container[_ngcontent-%COMP%]{background:#fff;border-color:#b3b3b3 #ccc #d9d9d9}.ng-select.ng-select-opened[_ngcontent-%COMP%] > .ng-select-container[_ngcontent-%COMP%]:hover{box-shadow:none}.ng-select.ng-select-opened[_ngcontent-%COMP%] > .ng-select-container[_ngcontent-%COMP%]   .ng-arrow[_ngcontent-%COMP%]{top:-2px;border-color:transparent transparent #999;border-width:0 5px 5px}.ng-select.ng-select-opened[_ngcontent-%COMP%] > .ng-select-container[_ngcontent-%COMP%]   .ng-arrow[_ngcontent-%COMP%]:hover{border-color:transparent transparent #333}.ng-select.ng-select-opened.ng-select-top[_ngcontent-%COMP%] > .ng-select-container[_ngcontent-%COMP%]{border-top-right-radius:0;border-top-left-radius:0}.ng-select.ng-select-opened.ng-select-right[_ngcontent-%COMP%] > .ng-select-container[_ngcontent-%COMP%]{border-top-right-radius:0;border-bottom-right-radius:0}.ng-select.ng-select-opened.ng-select-bottom[_ngcontent-%COMP%] > .ng-select-container[_ngcontent-%COMP%]{border-bottom-right-radius:0;border-bottom-left-radius:0}.ng-select.ng-select-opened.ng-select-left[_ngcontent-%COMP%] > .ng-select-container[_ngcontent-%COMP%]{border-top-left-radius:0;border-bottom-left-radius:0}.ng-select.ng-select-focused[_ngcontent-%COMP%]:not(.ng-select-opened) > .ng-select-container[_ngcontent-%COMP%]{border-color:#007eff;box-shadow:inset 0 1px 1px rgba(0,0,0,0.075),0 0 0 3px rgba(0,126,255,0.1)}.ng-select.ng-select-disabled[_ngcontent-%COMP%] > .ng-select-container[_ngcontent-%COMP%]{background-color:#f9f9f9}.ng-select[_ngcontent-%COMP%]   .ng-has-value[_ngcontent-%COMP%]   .ng-placeholder[_ngcontent-%COMP%]{display:none}.ng-select[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]{color:#333;background-color:#fff;border-radius:4px;border:1px solid #ccc;min-height:36px;align-items:center}.ng-select[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]:hover{box-shadow:0 1px 0 rgba(0,0,0,0.06)}.ng-select[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]{align-items:center;padding-left:10px}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-select[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]{padding-right:10px;padding-left:0}.ng-select[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-placeholder[_ngcontent-%COMP%]{color:#999}.ng-select.ng-select-single[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]{height:36px}.ng-select.ng-select-single[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-input[_ngcontent-%COMP%]{top:5px;left:0;padding-left:10px;padding-right:50px}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-select.ng-select-single[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-input[_ngcontent-%COMP%]{padding-right:10px;padding-left:50px}.ng-select.ng-select-multiple.ng-select-disabled[_ngcontent-%COMP%] > .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value[_ngcontent-%COMP%]{background-color:#f9f9f9;border:1px solid #e6e6e6}.ng-select.ng-select-multiple.ng-select-disabled[_ngcontent-%COMP%] > .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value[_ngcontent-%COMP%]   .ng-value-label[_ngcontent-%COMP%]{padding:0 5px}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]{padding-top:5px;padding-left:7px}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]{padding-right:7px;padding-left:0}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value[_ngcontent-%COMP%]{font-size:.9em;margin-bottom:5px;color:#333;background-color:#ebf5ff;border-radius:2px;margin-right:5px}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value[_ngcontent-%COMP%]{margin-right:0;margin-left:5px}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value.ng-value-disabled[_ngcontent-%COMP%]{background-color:#f9f9f9}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value.ng-value-disabled[_ngcontent-%COMP%]   .ng-value-label[_ngcontent-%COMP%]{padding-left:5px}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value.ng-value-disabled[_ngcontent-%COMP%]   .ng-value-label[_ngcontent-%COMP%]{padding-left:0;padding-right:5px}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value[_ngcontent-%COMP%]   .ng-value-label[_ngcontent-%COMP%]{display:inline-block;padding:1px 5px}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value[_ngcontent-%COMP%]   .ng-value-icon[_ngcontent-%COMP%]{display:inline-block;padding:1px 5px}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value[_ngcontent-%COMP%]   .ng-value-icon[_ngcontent-%COMP%]:hover{background-color:#d1e8ff}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value[_ngcontent-%COMP%]   .ng-value-icon.left[_ngcontent-%COMP%]{border-right:1px solid #b8dbff}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value[_ngcontent-%COMP%]   .ng-value-icon.left[_ngcontent-%COMP%]{border-left:1px solid #b8dbff;border-right:none}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value[_ngcontent-%COMP%]   .ng-value-icon.right[_ngcontent-%COMP%]{border-left:1px solid #b8dbff}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value[_ngcontent-%COMP%]   .ng-value-icon.right[_ngcontent-%COMP%]{border-left:0;border-right:1px solid #b8dbff}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-input[_ngcontent-%COMP%]{padding:0 0 3px 3px}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-input[_ngcontent-%COMP%]{padding:0 3px 3px 0}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-input[_ngcontent-%COMP%] > input[_ngcontent-%COMP%]{color:#000}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-placeholder[_ngcontent-%COMP%]{top:5px;padding-bottom:5px;padding-left:3px}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-placeholder[_ngcontent-%COMP%]{padding-right:3px;padding-left:0}.ng-select[_ngcontent-%COMP%]   .ng-clear-wrapper[_ngcontent-%COMP%]{color:#999}.ng-select[_ngcontent-%COMP%]   .ng-clear-wrapper[_ngcontent-%COMP%]:hover   .ng-clear[_ngcontent-%COMP%]{color:#D0021B}.ng-select[_ngcontent-%COMP%]   .ng-spinner-zone[_ngcontent-%COMP%]{padding:5px 5px 0 0}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-select[_ngcontent-%COMP%]   .ng-spinner-zone[_ngcontent-%COMP%]{padding:5px 0 0 5px}.ng-select[_ngcontent-%COMP%]   .ng-arrow-wrapper[_ngcontent-%COMP%]{width:25px;padding-right:5px}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-select[_ngcontent-%COMP%]   .ng-arrow-wrapper[_ngcontent-%COMP%]{padding-left:5px;padding-right:0}.ng-select[_ngcontent-%COMP%]   .ng-arrow-wrapper[_ngcontent-%COMP%]:hover   .ng-arrow[_ngcontent-%COMP%]{border-top-color:#666}.ng-select[_ngcontent-%COMP%]   .ng-arrow-wrapper[_ngcontent-%COMP%]   .ng-arrow[_ngcontent-%COMP%]{border-color:#999 transparent transparent;border-style:solid;border-width:5px 5px 2.5px}.ng-dropdown-panel[_ngcontent-%COMP%]{background-color:#fff;border:1px solid #ccc;box-shadow:0 1px 0 rgba(0,0,0,0.06);left:0}.ng-dropdown-panel.ng-select-top[_ngcontent-%COMP%]{bottom:100%;border-top-right-radius:4px;border-top-left-radius:4px;border-bottom-color:#e6e6e6;margin-bottom:-1px}.ng-dropdown-panel.ng-select-top[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option[_ngcontent-%COMP%]:first-child{border-top-right-radius:4px;border-top-left-radius:4px}.ng-dropdown-panel.ng-select-right[_ngcontent-%COMP%]{left:100%;top:0;border-top-right-radius:4px;border-bottom-right-radius:4px;border-bottom-left-radius:4px;border-bottom-color:#e6e6e6;margin-bottom:-1px}.ng-dropdown-panel.ng-select-right[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option[_ngcontent-%COMP%]:first-child{border-top-right-radius:4px}.ng-dropdown-panel.ng-select-bottom[_ngcontent-%COMP%]{top:100%;border-bottom-right-radius:4px;border-bottom-left-radius:4px;border-top-color:#e6e6e6;margin-top:-1px}.ng-dropdown-panel.ng-select-bottom[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option[_ngcontent-%COMP%]:last-child{border-bottom-right-radius:4px;border-bottom-left-radius:4px}.ng-dropdown-panel.ng-select-left[_ngcontent-%COMP%]{left:-100%;top:0;border-top-left-radius:4px;border-bottom-right-radius:4px;border-bottom-left-radius:4px;border-bottom-color:#e6e6e6;margin-bottom:-1px}.ng-dropdown-panel.ng-select-left[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option[_ngcontent-%COMP%]:first-child{border-top-left-radius:4px}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-header[_ngcontent-%COMP%]{border-bottom:1px solid #ccc;padding:5px 7px}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-footer[_ngcontent-%COMP%]{border-top:1px solid #ccc;padding:5px 7px}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-optgroup[_ngcontent-%COMP%]{user-select:none;padding:8px 10px;font-weight:500;color:rgba(0,0,0,0.54);cursor:pointer}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-optgroup.ng-option-disabled[_ngcontent-%COMP%]{cursor:default}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-optgroup.ng-option-marked[_ngcontent-%COMP%]{background-color:#f5faff}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-optgroup.ng-option-selected[_ngcontent-%COMP%], .ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-optgroup.ng-option-selected.ng-option-marked[_ngcontent-%COMP%]{background-color:#ebf5ff;font-weight:600}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option[_ngcontent-%COMP%]{background-color:#fff;color:rgba(0,0,0,0.87);padding:8px 10px}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option.ng-option-selected[_ngcontent-%COMP%], .ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option.ng-option-selected.ng-option-marked[_ngcontent-%COMP%]{color:#333;background-color:#ebf5ff}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option.ng-option-selected[_ngcontent-%COMP%]   .ng-option-label[_ngcontent-%COMP%], .ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option.ng-option-selected.ng-option-marked[_ngcontent-%COMP%]   .ng-option-label[_ngcontent-%COMP%]{font-weight:600}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option.ng-option-marked[_ngcontent-%COMP%]{background-color:#f5faff;color:#333}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option.ng-option-disabled[_ngcontent-%COMP%]{color:#ccc}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option.ng-option-child[_ngcontent-%COMP%]{padding-left:22px}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option.ng-option-child[_ngcontent-%COMP%]{padding-right:22px;padding-left:0}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option[_ngcontent-%COMP%]   .ng-tag-label[_ngcontent-%COMP%]{font-size:80%;font-weight:400;padding-right:5px}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option[_ngcontent-%COMP%]   .ng-tag-label[_ngcontent-%COMP%]{padding-left:5px;padding-right:0}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-dropdown-panel[_ngcontent-%COMP%]{direction:rtl;text-align:right}  .ng-dropdown-panel .ng-option {\n  white-space: normal !important;\n  word-wrap: break-word;\n  line-height: 1.4;\n  padding: 8px 12px;\n  height: auto;\n  min-height: auto;\n}  .ng-dropdown-panel .ng-option.ng-option-highlighted {\n  white-space: normal !important;\n}"], changeDetection: 0 });


/***/ }),

/***/ 74338:
/*!**********************************************************************************************************************************!*\
  !*** ./src/app/@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module.ts ***!
  \**********************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SchoolLevelAndLocationFilteredModule": function() { return /* binding */ SchoolLevelAndLocationFilteredModule; }
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ 16274);
/* harmony import */ var _nebular_theme__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @nebular/theme */ 53881);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ 93324);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ngx-translate/core */ 81633);
/* harmony import */ var _school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./school-level-and-location-filtered.component */ 23414);
/* harmony import */ var _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ng-select/ng-select */ 21499);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 42741);







class SchoolLevelAndLocationFilteredModule {
}
SchoolLevelAndLocationFilteredModule.ɵfac = function SchoolLevelAndLocationFilteredModule_Factory(t) { return new (t || SchoolLevelAndLocationFilteredModule)(); };
SchoolLevelAndLocationFilteredModule.ɵmod = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineNgModule"]({ type: SchoolLevelAndLocationFilteredModule });
SchoolLevelAndLocationFilteredModule.ɵinj = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjector"]({ imports: [[
            _angular_common__WEBPACK_IMPORTED_MODULE_2__.CommonModule,
            _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbSelectModule,
            _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbLayoutModule,
            _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbCardModule,
            _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbSpinnerModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormsModule,
            _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__.TranslateModule,
            _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_6__.NgSelectModule,
        ]] });
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵsetNgModuleScope"](SchoolLevelAndLocationFilteredModule, { declarations: [_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_0__.SchoolLevelAndLocationFilteredComponent], imports: [_angular_common__WEBPACK_IMPORTED_MODULE_2__.CommonModule,
        _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbSelectModule,
        _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbLayoutModule,
        _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbCardModule,
        _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbSpinnerModule,
        _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormsModule,
        _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__.TranslateModule,
        _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_6__.NgSelectModule], exports: [_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_0__.SchoolLevelAndLocationFilteredComponent] }); })();


/***/ })

}]);