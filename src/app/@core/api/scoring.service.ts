import {EventEmitter, Injectable} from '@angular/core';
import {Router} from '@angular/router';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {ConfigService} from '../utils/config.service';
import {ApiModel} from '../data/api';
import {ApiService} from './api.service';
import {AcademicScoreParamModel, AcademicScoreTableModel, CompetencyModel, ScoreModel} from '../data/scoring';
import {LocalStorageService} from '../utils/local-storage.service';

@Injectable()
export class ScoringService {

  private service = 'scoring';
  academicScoreHeader$: EventEmitter<AcademicScoreParamModel> = new EventEmitter<AcademicScoreParamModel>();

  constructor(
    private http: HttpClient,
    private router: Router,
    private configService: ConfigService,
    private apiService: ApiService,
    private localStorageService: LocalStorageService,
  ) {
  }

  competencyTable(params: any): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/api/v1/competencies`, params);
  }

  competencies(params: any): Observable<ApiModel<Array<CompetencyModel>>> {
    return this.apiService.post(this.service, '/api/v1/competencies', params);
  }

  competencyCategory(params: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, '/api/v1/competencies/category', params);
  }

  competenciesSave(params: any): Observable<ApiModel<Array<CompetencyModel>>> {
    return this.apiService.put(this.service, '/api/v1/competencies', params);
  }

  competenciesAddExisting(params: any): Observable<ApiModel<Array<CompetencyModel>>> {
    return this.apiService.put(this.service, '/api/v1/competencies/add-existing', params);
  }

  competenciesUpdate(params: any): Observable<ApiModel<Array<CompetencyModel>>> {
    return this.apiService.patch(this.service, '/api/v1/competencies', params);
  }

  competencyGet(competencyId, params): Observable<ApiModel<CompetencyModel>> {
    return this.apiService.get(this.service, `/api/v1/competencies/${competencyId}`, params);
  }

  mappingCompetencies(params: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, '/api/v1/competencies/mapping', params);
  }

  mappingCompetencyAdd(data: any): Observable<ApiModel<any>> {
    return this.apiService.put(this.service, '/api/v1/competencies/mapping', data);
  }

  mappingCompetencyDelete(params: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, '/api/v1/competencies/mapping', params);
  }

  mappingCompetencyByParent(params: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, '/api/v1/competencies/mapping/parent', params);
  }

  academicScoreCompetencyUpdate(params: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, '/api/v1/academic-score/competency', params);
  }

  academicScoreSubjects(params: any): Observable<ApiModel<Array<any>>> {
    return this.apiService.get(this.service, '/api/v1/academic-score/subjects', params);
  }

  academicScoreClasses(params: any): Observable<ApiModel<Array<any>>> {
    return this.apiService.get(this.service, '/api/v1/academic-score/classes', params);
  }

  academicScoreHeaderChange(param: AcademicScoreParamModel) {
    this.academicScoreHeader$.emit(param);
  }

  academicScoreInit(params: any): Observable<ApiModel<AcademicScoreTableModel>> {
    return this.apiService.post(this.service, '/api/v1/academic-score/init', params);
  }

  academicScoreScoreGet(params: any): Observable<ApiModel<ScoreModel>> {
    return this.apiService.get(this.service, '/api/v1/academic-score/score', params);
  }

  academicScoreScoreSave(data: any): Observable<ApiModel<ScoreModel>> {
    return this.apiService.post(this.service, '/api/v1/academic-score/score', data);
  }

  academicScoreScoreIncludeExclude(data: any): Observable<ApiModel<ScoreModel>> {
    return this.apiService.post(this.service, '/api/v1/academic-score/score/include-exclude', data);
  }

  academicScoreScoreUpdateSave(data: any): Observable<ApiModel<ScoreModel>> {
    return this.apiService.post(this.service, '/api/v1/academic-score/score/update', data);
  }

  academicScoreScoreRemedialSave(data: any): Observable<ApiModel<ScoreModel>> {
    return this.apiService.post(this.service, '/api/v1/academic-score/score/remedial', data);
  }

  academicScoreScoreRemedialUpdateSave(data: any): Observable<ApiModel<ScoreModel>> {
    return this.apiService.post(this.service, '/api/v1/academic-score/score/remedial/update', data);
  }

  academicScoreScoreExportExcel(params: any) {
    return this.apiService.get(this.service, '/api/v1/academic-score/score/excel', params, true, false, {
      responseType: 'blob',
    });
  }

  academicScoreDeleteStudentScoresByLowestCompetency(data): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, '/api/v1/academic-score/score/delete/lowest', data);
  }

  academicScoreCloneCompetency(data): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, '/api/v1/academic-score/competency/clone', data);
  }

  academicScoreDeleteCompetenciesAndStudentScores(data): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, '/api/v1/academic-score/score/delete/competencies', data);
  }

  academicScoreAutoExclude(data): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, '/api/v1/academic-score/score/auto-exclude', data);
  }

  meritDemeritScoreDetail(key: { pk: string, sk: string }): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/api/v1/merit-demerit-score/detail`, key);
  }

  meritDemeritScoreCreate(params: any): Observable<ApiModel<Array<any>>> {
    return this.apiService.put(this.service, '/api/v1/merit-demerit-score', params);
  }

  meritDemeritScoreUpdate(params: any): Observable<ApiModel<Array<any>>> {
    return this.apiService.patch(this.service, `/api/v1/merit-demerit-score/edit`, params);
  }

  meritDemeritScoreGet(params: any, real: boolean = false): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/api/v1/merit-demerit-score`, params, true, real);
  }

  meritDemeritScoreDelete(key: { pk: string, sk: string }): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, `/api/v1/merit-demerit-score/delete`, key);
  }

  meritDemeritScoreExcel(params: any) {
    return this.apiService.get(this.service, `/api/v1/merit-demerit-score/excel`, params, true, false, {
      responseType: 'blob',
    });
  }


  masterPredicateDetail(params: any, real: boolean = false): Observable<ApiModel<Array<any>>> {
    return this.apiService.get(this.service, '/api/v1/master-predicate', params, true, real);
  }

  masterPredicateSave(data: ScoreModel): Observable<ApiModel<ScoreModel>> {
    return this.apiService.post(this.service, '/api/v1/master-predicate', data);
  }

  masterPredicateAddExisting(data: ScoreModel): Observable<ApiModel<ScoreModel>> {
    return this.apiService.post(this.service, '/api/v1/master-predicate/add-existing', data);
  }

  masterPredicateValidate(data: any): Observable<ApiModel<Array<any>>> {
    return this.apiService.post(this.service, '/api/v1/master-predicate/validate', data);
  }

  masterPredicateUpdate(data: ScoreModel): Observable<ApiModel<ScoreModel>> {
    return this.apiService.patch(this.service, `/api/v1/master-predicate`, data);
  }

  masterPredicateDelete(subjectId: number, competencyName: number): Observable<ApiModel<ScoreModel>> {
    return this.apiService.delete(this.service, `/api/v1/master-predicate/${subjectId}/${competencyName}`);
  }


  meritDemeritCategoryCreate(data: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, '/api/v1/merit-demerit-category/', data);
  }

  meritDemeritCategoryGet(params: any, real: boolean = false): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, '/api/v1/merit-demerit-category/', params, true, real);
  }

  meritDemeritCategoryDetail(key: { pk: string, sk: string }): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, '/api/v1/merit-demerit-category/detail', key);
  }

  meritDemeritCategoryUpdate(params: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, '/api/v1/merit-demerit-category/edit', params);
  }

  meritDemeritCategoryDelete(key: { pk: string, sk: string[] }): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, '/api/v1/merit-demerit-category/delete', key);
  }

  meritDemeritCategoryExcel(params: any) {
    return this.apiService.get(this.service, `/api/v1/merit-demerit-category/excel`, params, true, false, {
      responseType: 'blob',
    });
  }

  meritDemeritCategoryAddExisting(data: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, '/api/v1/merit-demerit-category/add-existing', data);
  }

  meritDemeritCategorySelectOptions(params: any, real: boolean = false) {
    return this.apiService.get(this.service, `/api/v1/merit-demerit-category/select-options`, params, true, real);
  }


  teacherCommentGet(params: any): Observable<ApiModel<Array<any>>> {
    return this.apiService.get(this.service, '/api/v1/teacher-comment', params);
  }

  teacherCommentSave(data: any): Observable<ApiModel<Array<any>>> {
    return this.apiService.put(this.service, '/api/v1/teacher-comment', data);
  }

  teacherCommentExcel(params: any) {
    return this.apiService.get(this.service, `/api/v1/teacher-comment/excel`, params, true, false, {
      responseType: 'blob',
    });
  }

  teacherCommentGenerate(params: any): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, '/api/v1/teacher-comment/generate', params);
  }

  competencyLevel1(params: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, '/api/v1/competencies/parent', params);
  }

  competencyMax(params: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, '/api/v1/competencies/max', params);
  }

  recalculateScore(params: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, '/api/v1/trigger/recalculate-score', params);
  }

  generateCommentCompetencies(params: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, '/api/v1/trigger/comment-competency', params);
  }
}
