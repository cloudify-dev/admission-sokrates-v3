import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormArray, FormBuilder} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {concat, of, Subject} from 'rxjs';
import {catchError, delay, distinctUntilChanged, switchMap, tap} from 'rxjs/operators';
import {StudentDataService} from '../../../../../../@core/api/student-data.service';
import {code} from '../../../../../../@core/data/code';
import {NbToastrService} from '@nebular/theme';
import {TranslateService} from '@ngx-translate/core';
import * as moment from 'moment';

@Component({
  selector: 'skr-sibling-edit',
  templateUrl: './sibling-edit.component.html',
  styleUrls: ['./sibling-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class StudentDataFormEditSiblingsComponent implements OnInit {

  siblingsData: FormArray;
  id: number;

  loading = {
    init: false,
    student: false,
    save: false,
  };

  studentData: any;

  student$: any;
  studentLoading = false;
  studentInput$ = new Subject<string>();
  value: any;
  error: any;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private toastr: NbToastrService,
    private studentDataService: StudentDataService,
    private ref: ChangeDetectorRef,
    private fb: FormBuilder,
    private translateService: TranslateService,
  ) {
    this.getAllStudentWithStudentNis();
  }

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.getSiblingsDetails();
  }

  onChangeStudentSibling(item, index) {
    this.siblingsData.controls[index]['controls'].sibling_name.setValue(item ? item.student_name : null);
    this.siblingsData.controls[index]['controls'].sibling_nis.setValue(item ? item.nis : null);
    this.siblingsData.controls[index]['controls'].sibling_student_id.setValue(item ? item.student_id : null);
    this.siblingsData.controls[index]['controls'].year_level_id.setValue(item ? item.enroll_year_level_id : null);
    this.siblingsData.controls[index]['controls'].gender.setValue(item ? item.gender : null);
    this.siblingsData.controls[index]['controls'].place_of_birth.setValue(item ? item.place_of_birth : null);
    this.siblingsData.controls[index]['controls'].student_sibling_group.setValue(item ? item.student_sibling_group : null);
    this.siblingsData.controls[index]['controls'].date_of_birth.setValue(item ? new Date(item.date_of_birth) : null);

    // ada bug pada saat display date, displaynya itu 1 hari setelah tanggal sebenarnya
    // misal di database itu harusnya 30 mei, yang didisplay malah 31 mei
    // const dateOfBirth = new Date(item.date_of_birth);
    // this.siblingsData.controls[index]['controls'].date_of_birth.setValue(item ? new Date(dateOfBirth.setMinutes(dateOfBirth.getMinutes() + dateOfBirth.getTimezoneOffset())).toISOString() : null);
  }

  getSiblingsDetails() {
    this.loading.init = true;
    this.siblingsData = this.fb.array([]);
    this.studentDataService.studentSiblingDetail(this.id)
      .subscribe(response => {
        if (response.status) {
          const dataSibling = response.data;
          dataSibling.forEach(element => {
            const siblings = this.fb.group({
              sibling_id: element.sibling_id,
              sibling_name: element.sibling_name,
              sibling_nis: element.sibling_nis,
              year_level_id: element.year_level_id,
              gender: element.gender,
              sibling_student_id: +element.student_id,
              place_of_birth: element.place_of_birth,
              date_of_birth: new Date(element.date_of_birth),
            });
            this.siblingsData.push(siblings);
          });
        } else {
          this.error = response.message;
          this.toastr.danger(response.message);
        }
        this.loading.init = false;
        this.ref.detectChanges();
      }, error => {
        this.loading.init = false;
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
      });
  }

  onChangeYearLevelRelation(item, index) {
    this.siblingsData.controls[index]['controls'].year_level_id.setValue(item ? item.year_level_id : null);
  }

  onClickBack() {
    if (this.router.url === '/pages/student/student-data/' + this.id + '/sibling-edit') {
      this.router.navigate(['../profile'], {relativeTo: this.route});
    } else {
      this.router.navigate(['pages/student/my-profile']);
    }
  }

  onSubmit(form) {
    this.loading.save = true;

    // tampilan datepicker itu 13 mei, tapi value sebenarnya itu somehow jadi 12 mei --> ngebug
    // validasi datepicker, yang kesave biar +1 hari
    form.value.forEach(sibling => {
      const dateOfBirth = new Date(sibling.date_of_birth);
      sibling.date_of_birth = new Date(dateOfBirth.setMinutes(dateOfBirth.getMinutes() - dateOfBirth.getTimezoneOffset())).toISOString();
    });

    this.studentDataService.studentSiblingUpdate(
      this.id,
      form.value,
    )
      .subscribe(response => {
        if (response.status) {
          this.loading.save = false;
          this.translateService.get('student_data.menu')
            .subscribe(text => {
              this.toastr.success(text.edit_sibling_data, code.success.success, {
                destroyByClick: true,
                duration: 2000,
                icon: 'checkmark-circle-outline',
              });
              this.onClickBack();
            });
        } else {
          this.loading.save = false;
          this.error = response.message;
          this.toastr.danger(response.message);
        }
        this.loading.save = false;
        this.ref.detectChanges();
      }, error => {
        this.loading.save = false;
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
      });
  }

  getAllStudentWithStudentNis() {
    this.loading.student = true;
    this.studentDataService.get({})
      .subscribe((response: any) => {
        if (response['error'] === 0) {
          this.studentData = response['result'].slice();
          this.loading.student = false;
          this.loadStudent();
        } else {
          this.loading.student = false;
        }
      }, error => {
        this.loading.student = false;
      });
  }

  getAsyncStudent(keyword: string = null) {
    let items = this.studentData;
    if (keyword) {
      if (items) {
        items = this.studentData.filter((x: any) => {
          return x.student_data.toLocaleLowerCase().indexOf(keyword.toLocaleLowerCase()) > -1;
        });
      }
    }
    return of(items).pipe(delay(100));
  }

  private loadStudent() {
    this.student$ = concat(
      of([]),
      this.studentInput$.pipe(
        distinctUntilChanged(),
        tap(() => this.studentLoading = true),
        switchMap(keyword => this.getAsyncStudent(keyword).pipe(
          catchError(() => of([])),
          tap(() => this.studentLoading = false),
        )),
      ),
    );
  }
}
