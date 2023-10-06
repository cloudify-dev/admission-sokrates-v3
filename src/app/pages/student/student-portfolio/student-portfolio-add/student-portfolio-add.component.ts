import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import * as moment from 'moment';
import {NbToastrService} from '@nebular/theme';
import { SelectionType } from '@swimlane/ngx-datatable';
import {ActivatedRoute, Router} from '@angular/router';
import {code} from '../../../../@core/data/code';
import {StudentService} from '../../../../@core/api/student.service';
import {FileService} from '../../../../@core/utils/file.service';

@Component({
  selector: 'skr-student-portfolio-add',
  templateUrl: './student-portfolio-add.component.html',
  styleUrls: ['./student-portfolio-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentPortfolioAddComponent implements OnInit {
  s3url: any = null;
  students = null;
  file = null;
  photos: any = [];
  selected = [];
  SelectionType = SelectionType;
  showPublish: boolean = false;


  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private studentService: StudentService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private fileService: FileService,
  ) {
  }

  ngOnInit(): void {
    this.initForm();
  }

  form: FormGroup;

  loading = {
    getStudent: false,
    save: false,
    upload: false,
  };

  isDisabled = {
    getStudent: false,
  };

  subscriber: any;
  data: any;
  studentChecked = false;
  j = 0;

  initForm(): void {
    this.form = new FormGroup({
      'academic_year': new FormControl(null, Validators.required),
      'academic_calendar_id': new FormControl(null, Validators.required),
      'period_id': new FormControl(null, Validators.required),
      'school_location_id': new FormControl(null, Validators.required),
      'school_level_id': new FormControl(null, Validators.required),
      'year_level_id': new FormControl(null, Validators.required),
      'pathway_id': new FormControl(null, Validators.required),
      'class_id': new FormControl(null, Validators.required),
      'subject_id': new FormControl(null, Validators.required),
      'student_id': new FormControl([]),
      'activity_name': new FormControl(null, Validators.required),
      'activity_date': new FormControl(null, Validators.required),
      'published': new FormControl(false),
      'publish_date': new FormControl(null),
      'selected': new FormControl([]),
    });
  }

  onChangeAcademicYearFrom(item) {
    this.form.controls['academic_year'].markAsTouched();
    this.form.controls['academic_year'].setValue(item ? item.academic_year : null);

    this.form.controls['period_id'].markAsTouched();
    this.form.controls['period_id'].setValue(item ? item.period_id : null);
  }

  onChangeClass(item): void {
    this.form.controls['class_id'].markAsTouched();
    this.form.controls['class_id'].setValue(item ? item.class_id : null);

    this.form.controls['school_level_id'].markAsTouched();
    this.form.controls['school_level_id'].setValue(item ? item.school_level_id : null);

    this.form.controls['year_level_id'].markAsTouched();
    this.form.controls['year_level_id'].setValue(item ? item.year_level_id : null);

    this.form.controls['school_location_id'].markAsTouched();
    this.form.controls['school_location_id'].setValue(item ? item.school_location_id : null);

    this.form.controls['academic_calendar_id'].markAsTouched();
    this.form.controls['academic_calendar_id'].setValue(item ? item.academic_calendar_id : null);

    this.form.controls['pathway_id'].markAsTouched();
    this.form.controls['pathway_id'].setValue(item ? item.pathway_id : null);

  }

  onChangeSubject(item): void {
    this.form.controls['subject_id'].markAsTouched();
    this.form.controls['subject_id'].setValue(item ? item.subject_id : null);

    this.getStudent();
  }

  onChangeActivityDate(item): void {
    this.form.controls['activity_date'].setValue(moment(new Date(item)).toISOString());
  }

  onChangePublishDate(item): void {
    this.form.controls['publish_date'].setValue(moment(new Date(item)).toISOString());
  }

  onCheckStudent(row, item) {
    this.students[row].checked = item;
  }

  onChangeDescription(row, item) {
    // console.log(row, item.target.value);
    this.students[row].description = item.target.value;
  }

  onChangeVideoLink(row, item) {
    // console.log(row, item.target.value);
    this.students[row].video_link = item.target.value;
  }

  onFileChange(row, event): void {
    if (event.target.files.length > 0) {
      const name = event.target.files[0].name;
      const params = {name: name, type: event.target.files[0].type };
      this.students[row].image = params;
      this.photos[row] = event.target.files[0];
    } else {
      this.photos[row] = null;
    }
  }

  onChangeActivityName(item) {
    this.form.controls['activity_name'].setValue(item.target.value);
  }

  onSelect(item) {
    for (const i in this.students) {
      if (this.students[i]) {
        let changed = false;
        for (const selected of item.selected) {
          if (selected.student_id === this.students[i].student_id) {
            this.students[i].checked = true;
            changed = true;
          }
        }
        if (changed === false) {
          this.students[i].checked = false;
        }
      }
    }


    for (const i in this.students) {
      if (this.students[i].checked !== true) {
        this.students[i].checked = false;
      }
    }
  }

  showPublishDate() {
    if (this.showPublish === false) {
      this.showPublish = true;
    } else if (this.showPublish === true) {
      this.showPublish = false;
    }
  }


  getStudent() {

    if (this.isDisabled.getStudent) {
      return;
    }

    this.loading.getStudent = true;

    if (this.subscriber) {
      this.subscriber.unsubscribe();
    }

    this.subscriber = this.studentService.getStudentPortfolioAddList({
      academic_year: this.form.get('academic_year').value,
      period_id: this.form.get('period_id').value,
      school_level_id: this.form.get('school_level_id').value,
      school_location_id: this.form.get('school_location_id').value,
      year_level_id: this.form.get('year_level_id').value,
      pathway_id: this.form.get('pathway_id').value,
      class_id: this.form.get('class_id').value,
      subject_id: this.form.get('subject_id').value,
    })
      .subscribe(response => {
        if (response.status) {
          this.students = response.data || [];
        } else {
          this.toastr.danger(response.message, code.error.error);
        }
        this.loading.getStudent = false;
        this.ref.detectChanges();
      }, error => {
        this.loading.getStudent = false;
        this.toastr.danger(error);
        this.ref.detectChanges();
      });
  }

  onCancel() {
    this.router.navigate([`../list`], {relativeTo: this.route});
  }

  async onSubmit() {
    this.loading.save = true;
    if (this.form.controls['publish_date'].value) {
      const date1 = new Date(this.form.controls['publish_date'].value).setHours(23, 59, 59, 0);
      this.form.get('publish_date').setValue(moment(new Date(date1))['_i']);
    }

    this.form.get('selected').setValue(this.students);
    const toast = this.toastr.info(code.info.running_in_background, 'Uploading Attachments', {
      destroyByClick: false,
      duration: 0,
      icon: 'square',
      toastClass: 'bg-none',
      hasIcon: true,
    });
    let isError = false;
    try {
      for (let i = 0; i < this.photos.length; i++) {
        if (this.photos[i] !== undefined && this.photos[i] !== null) {
          // console.log(this.photos[i]);
          this.students[i].path = await this.fileService.uploadFileS3(this.photos[i], 'portfolio');
          this.j = this.j + 1;
        }
      }
      for (let i = 0; i < this.photos.length; i++) {
        this.form.get('path')[i].setValue(this.s3url[i]);
      }
    } catch (e) {
      isError = true;
      this.loading.upload = false;
      toast.close();
      this.toastr.danger(code.error.file_upload_error, code.error.error);
    }

    this.studentService.addStudentPortfolio(this.form.value).subscribe(response => {
      if (response.status) {
        if (!isError) {
          toast.close();
          this.toastr.success('Album Successfully Added!', code.success.success);
          this.onCancel();
        }
      } else {
        this.toastr.danger(response.message, code.error.error);
      }
      this.loading.save = false;
    }, error => {
      this.loading.save = false;
      this.toastr.danger(error);
      this.ref.detectChanges();
    });
  }
}
