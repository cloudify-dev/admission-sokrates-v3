import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {FormArray, FormBuilder, FormControl, FormGroup, Validators} from '@angular/forms';
import {StudentDataService} from '../../../../../../@core/api/student-data.service';
import {code} from '../../../../../../@core/data/code';
import {NbDateService, NbToastrService} from '@nebular/theme';
import {TranslateService} from '@ngx-translate/core';
import * as moment from 'moment';

@Component({
  selector: 'skr-sibling-add',
  templateUrl: './sibling-add.component.html',
  styleUrls: ['./sibling-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class StudentDataFormAddSiblingsComponent implements OnInit {

  @Input()
  siblingFormGroup: FormGroup;

  @Output()
  siblingFormGroupChange = new EventEmitter<FormGroup>();

  id: number;
  hasData: boolean;
  disabled: boolean;
  disabledMinus: boolean;
  lengthOfStudentStudentSiblingsForm: any = 0;
  value: any;
  error: any;
  studentData: any;

  loading = {
    student: false,
    save: false,
  };

  filter = {
    school_level_id: null,
    school_location_id: null,
  };

  siblingPotentialStudent = [];
  cantFindSibling = [];

  min: Date;
  max: Date;

  constructor(
    private studentDataService: StudentDataService,
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private translateService: TranslateService,
    protected dateService: NbDateService<Date>,
  ) {
    this.cantFindSibling[0] = true;
    this.siblingPotentialStudent[0] = false;

    this.min = this.dateService.addYear(this.dateService.today(), -1000);
    this.max = this.dateService.addYear(this.dateService.today(), 1000);
  }

  ngOnInit(): void {
    this.disabledMinus = true;
    this.initForms();
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.getStudentDetail();

    this.siblingFormGroup.statusChanges.subscribe(res => {
      this.siblingFormGroupChange.emit(this.siblingFormGroup);
    });
  }

  getStudentDetail(): void {
    this.studentDataService
      .getStudentProfile(this.id)
      .subscribe(res => {
        if (res.status) {
          this.filter.school_level_id = +res.data.school_level_id || null;
          this.filter.school_location_id = +res.data.school_location_id || null;
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.ref.detectChanges();
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
      });
  }

  initForms() {
    this.siblingFormGroup = new FormGroup({
      siblings: new FormArray([]),
    });
  }

  newSiblings(): FormGroup {
    return new FormGroup({
      sibling_name: new FormControl(null, Validators.required),
      sibling_nis: new FormControl(null, {}),
      sibling_student_id: new FormControl(null, {}),
      year_level_id: new FormControl(null, {}),
      gender: new FormControl(null, {}),
      date_of_birth: new FormControl(null, Validators.required),
      date_of_birth_label: new FormControl(null),
      place_of_birth: new FormControl(null, Validators.required),
      student_id: new FormControl(this.id, {}),
      student_sibling_group: new FormControl(null, {}),
      internal: new FormControl(true, {}),
    });
  }

  getSiblingsFormArray(): FormArray {
    return this.siblingFormGroup.controls['siblings'] as FormArray;
  }

  onChangeYearLevelRelation(item, index) {
    this.getSiblingsFormArray().controls[index]['controls'].year_level_id.setValue(item ? item.year_level_id : null);
  }

  onChangeSiblingType(event: any, i: number) {
    if (event) {
      this.siblingPotentialStudent[i] = true;
      this.cantFindSibling[i] = true;
      this.getSiblingsFormArray().controls[i]['controls'].internal.setValue(false);

      // code di bawah berfungsi untuk membuat null semua field input apabila terjadi perubahan di sibling_type
      this.getSiblingsFormArray().controls[i]['controls'].sibling_name.setValue(null);
      this.getSiblingsFormArray().controls[i]['controls'].sibling_nis.setValue(null);
      this.getSiblingsFormArray().controls[i]['controls'].sibling_student_id.setValue(null);
      this.getSiblingsFormArray().controls[i]['controls'].year_level_id.setValue(null);
      this.getSiblingsFormArray().controls[i]['controls'].gender.setValue(null);
      this.getSiblingsFormArray().controls[i]['controls'].place_of_birth.setValue(null);
      this.getSiblingsFormArray().controls[i]['controls'].student_sibling_group.setValue(null);
      this.getSiblingsFormArray().controls[i]['controls'].date_of_birth.setValue(null);
      this.getSiblingsFormArray().controls[i]['controls'].date_of_birth_label.setValue(null);

      // code di bawah berfungsi untuk meng-enable semua input field
      // this.getSiblingsFormArray().controls[i]['controls'].sibling_name.enable();
      // this.getSiblingsFormArray().controls[i]['controls'].sibling_nis.enable();
      // this.getSiblingsFormArray().controls[i]['controls'].sibling_student_id.enable();
      // this.getSiblingsFormArray().controls[i]['controls'].year_level_id.enable();
      // this.getSiblingsFormArray().controls[i]['controls'].gender.enable();
      // this.getSiblingsFormArray().controls[i]['controls'].place_of_birth.enable();
      // this.getSiblingsFormArray().controls[i]['controls'].student_sibling_group.enable();
      // this.getSiblingsFormArray().controls[i]['controls'].date_of_birth.enable();
      // this.getSiblingsFormArray().controls[i]['controls'].date_of_birth_label.enable();
    } else {
      this.siblingPotentialStudent[i] = false;
      this.cantFindSibling[i] = false;
      this.getSiblingsFormArray().controls[i]['controls'].year_level_id.setValue(event ? event.year_level_id : null);
      this.getSiblingsFormArray().controls[i]['controls'].internal.setValue(true);

      // code di bawah berfungsi untuk membuat null semua field input apabila terjadi perubahan di sibling_type
      this.getSiblingsFormArray().controls[i]['controls'].sibling_name.setValue(null);
      this.getSiblingsFormArray().controls[i]['controls'].sibling_nis.setValue(null);
      this.getSiblingsFormArray().controls[i]['controls'].sibling_student_id.setValue(null);
      this.getSiblingsFormArray().controls[i]['controls'].year_level_id.setValue(null);
      this.getSiblingsFormArray().controls[i]['controls'].gender.setValue(null);
      this.getSiblingsFormArray().controls[i]['controls'].place_of_birth.setValue(null);
      this.getSiblingsFormArray().controls[i]['controls'].student_sibling_group.setValue(null);
      this.getSiblingsFormArray().controls[i]['controls'].date_of_birth.setValue(null);
      this.getSiblingsFormArray().controls[i]['controls'].date_of_birth_label.setValue(null);

      // code di bawah berfungsi untuk meng-disable semua input field
      // this.getSiblingsFormArray().controls[i]['controls'].sibling_name.disable();
      // this.getSiblingsFormArray().controls[i]['controls'].sibling_nis.disable();
      // this.getSiblingsFormArray().controls[i]['controls'].sibling_student_id.disable();
      // this.getSiblingsFormArray().controls[i]['controls'].year_level_id.disable();
      // this.getSiblingsFormArray().controls[i]['controls'].gender.disable();
      // this.getSiblingsFormArray().controls[i]['controls'].place_of_birth.disable();
      // this.getSiblingsFormArray().controls[i]['controls'].student_sibling_group.disable();
      // this.getSiblingsFormArray().controls[i]['controls'].date_of_birth.disable();
      // this.getSiblingsFormArray().controls[i]['controls'].date_of_birth_label.disable();
    }
  }

  onChangeStudentSibling(item, index) {
    if (item) {
      this.getSiblingsFormArray().controls[index]['controls'].sibling_name.setValue(item ? item.student_name : null);
      this.getSiblingsFormArray().controls[index]['controls'].sibling_nis.setValue(item ? item.nis : null);
      this.getSiblingsFormArray().controls[index]['controls'].sibling_student_id.setValue(item ? item.student_id : null);
      this.getSiblingsFormArray().controls[index]['controls'].year_level_id.setValue(item ? item.year_level_id : null);
      this.getSiblingsFormArray().controls[index]['controls'].gender.setValue(item ? (item.gender === 'M' ? 'Male' : 'Female') : null);
      this.getSiblingsFormArray().controls[index]['controls'].place_of_birth.setValue(item ? item.place_of_birth : null);
      this.getSiblingsFormArray().controls[index]['controls'].student_sibling_group.setValue(item ? item.student_sibling_group : null);

      // ada bug pada saat display date, displaynya itu 1 hari setelah tanggal sebenarnya
      // misal di database itu harusnya 30 mei, yang didisplay malah 31 mei
      // const dateOfBirth = new Date(item.date_of_birth);
      // this.getSiblingsFormArray().controls[index]['controls'].date_of_birth.setValue(item ? new Date(dateOfBirth.setMinutes(dateOfBirth.getMinutes() + dateOfBirth.getTimezoneOffset())).toISOString() : null);
      // this.getSiblingsFormArray().controls[index]['controls'].date_of_birth_label.setValue(item ? moment(new Date(this.getSiblingsFormArray().controls[index]['controls'].date_of_birth.value)).format('MMM DD, YYYY') : null);

      this.getSiblingsFormArray().controls[index]['controls'].date_of_birth.setValue(item ? new Date(item.date_of_birth).toISOString() : null);
      this.getSiblingsFormArray().controls[index]['controls'].date_of_birth_label.setValue(item ? moment(new Date(this.getSiblingsFormArray().controls[index]['controls'].date_of_birth.value)).format('MMM DD, YYYY') : null);

      this.cantFindSibling[index] = false;
    }
  }

  // onChangeSiblingDateOfBirth(item, index) {
  //   this.getSiblingsFormArray().controls[index]['controls'].date_of_birth.setValue(item ? new Date(item.date_of_birth).toISOString() : null);
  //   this.getSiblingsFormArray().controls[index]['controls'].date_of_birth_label.setValue(item ? moment(new Date(item.date_of_birth)).format('MMM DD, YYYY') : null);
  // }

  pushData() {
    this.lengthOfStudentStudentSiblingsForm++;

    if (this.lengthOfStudentStudentSiblingsForm > 0) {
      this.disabledMinus = false;
    }

    if (this.lengthOfStudentStudentSiblingsForm === 5) {
      this.disabled = true;
    }

    this.getSiblingsFormArray().push(this.newSiblings());
    this.lengthOfStudentStudentSiblingsForm = this.getSiblingsFormArray().length;

    // buat semua input field jadi disabled kalau internal
    // let index = 0;
    // this.getSiblingsFormArray().controls.forEach(siblingFormArray => {
    //   if (siblingFormArray.get('internal').value === true && index < this.lengthOfStudentStudentSiblingsForm) {
    //     // code di bawah berfungsi untuk mendisable semua input field
    //     this.getSiblingsFormArray().controls[index]['controls'].sibling_name.disable();
    //     this.getSiblingsFormArray().controls[index]['controls'].sibling_nis.disable();
    //     this.getSiblingsFormArray().controls[index]['controls'].sibling_student_id.disable();
    //     this.getSiblingsFormArray().controls[index]['controls'].year_level_id.disable();
    //     this.getSiblingsFormArray().controls[index]['controls'].gender.disable();
    //     this.getSiblingsFormArray().controls[index]['controls'].place_of_birth.disable();
    //     this.getSiblingsFormArray().controls[index]['controls'].student_sibling_group.disable();
    //     this.getSiblingsFormArray().controls[index]['controls'].date_of_birth.disable();
    //     this.getSiblingsFormArray().controls[index]['controls'].date_of_birth_label.disable();
    //   }
    //
    //   index++;
    // });
  }

  popData(lastIndex) {
    if (this.getSiblingsFormArray().length > 0) {
      this.disabledMinus = false;
      this.lengthOfStudentStudentSiblingsForm--;
      this.getSiblingsFormArray().removeAt(parseInt(lastIndex, 10) - 1);
      this.lengthOfStudentStudentSiblingsForm = this.getSiblingsFormArray().length;
    }

    if (this.getSiblingsFormArray().length === 0) {
      this.disabledMinus = true;
    }

    this.disabled = false;
  }

  onClickBack() {
    if (this.router.url === '/pages/student/student-data/' + this.id + '/sibling-add') {
      this.router.navigate(['pages/student/student-data', this.id, 'profile']);
    } else {
      this.router.navigate(['pages/student/my-profile']);
    }
  }

  onSubmit(form) {
    this.loading.save = true;

    // tampilan datepicker itu 13 mei, tapi value sebenarnya itu somehow jadi 12 mei --> ngebug
    // validasi datepicker, yang kesave biar +1 hari
    form.value.siblings.forEach(sibling => {
      const dateOfBirth = new Date(sibling.date_of_birth);
      sibling.date_of_birth = new Date(dateOfBirth.setMinutes(dateOfBirth.getMinutes() - dateOfBirth.getTimezoneOffset())).toISOString();
    });

    this.studentDataService.studentSiblingCreate({
      student_id: this.id,
      student_siblings: form.value.siblings,
    })
      .subscribe(response => {
        if (response.status) {
          this.loading.save = false;
          this.translateService.get('student_data.menu')
            .subscribe(text => {
              this.toastr.success(text.add_sibling_data, code.success.success, {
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
}
