import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {ApiModel} from '../../../../../@core/data/api';
import {BookModel} from '../../../../../@core/data/store-book';
import {code} from '../../../../../@core/data/code';
import {NbToastrService} from '@nebular/theme';
import {StoreService} from '../../../../../@core/api/store.service';

@Component({
  selector: 'skr-book-add-from-existing',
  templateUrl: './book-add-from-existing.component.html',
  styleUrls: ['./book-add-from-existing.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BookAddFromExistingComponent implements OnInit {

  storeFormFrom: FormGroup;
  storeFormTo: FormGroup;
  loading = {
    save: false,
  };

  bookStatus = [
    {
      status: 'Not Submitted',
    },
    {
      status: 'Submitted',
    },
    {
      status: 'Approved',
    },
    {
      status: 'Rejected',
    },
  ];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private storeService: StoreService,
  ) { }

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.storeFormFrom = new FormGroup({
      academic_year: new FormControl(null, Validators.required),
      period_id: new FormControl(null, Validators.required),
      angkatan: new FormControl(null), // nanti tambahin Validators.required
      school_level_id: new FormControl(null, Validators.required),
      school_location_id: new FormControl(null, Validators.required),
      year_level_id: new FormControl(null, Validators.required),
      pathway_id: new FormControl(null, Validators.required),
      subject_id: new FormControl(null, Validators.required),
      status: new FormControl([], Validators.required),
    });

    this.storeFormTo = new FormGroup({
      academic_year: new FormControl(null, Validators.required),
      period_id: new FormControl(null, Validators.required),
      angkatan: new FormControl(null), // nanti tambahin Validators.required
      school_level_id: new FormControl(null, Validators.required),
      school_location_id: new FormControl(null, Validators.required),
      year_level_id: new FormControl(null, Validators.required),
      pathway_id: new FormControl(null, Validators.required),
      subject_id: new FormControl(null, Validators.required),
    });
  }

  // FROM
  onChangeAcademicYearFrom(item): void {
    this.storeFormFrom.get('academic_year').setValue(item ? item.academic_year : null);
    this.storeFormFrom.get('period_id').setValue(item ? item.period_id : null);
    this.storeFormFrom.get('angkatan').setValue(item ? item.angkatan : null);

    this.storeFormFrom.get('school_level_id').setValue(null);
    this.storeFormFrom.get('school_location_id').setValue(null);
    this.storeFormFrom.get('year_level_id').setValue(null);
  }

  onChangeSchoolLevelAndLocationFrom(item): void {
    this.storeFormFrom.get('school_level_id').setValue(item ? item.school_level_id : null);
    this.storeFormFrom.get('school_location_id').setValue(item ? item.school_location_id : null);

    this.storeFormFrom.get('year_level_id').setValue(null);
  }

  onChangeYearLevelFrom(item): void {
    this.storeFormFrom.get('year_level_id').setValue(item ? item.year_level_id : null);
    this.storeFormFrom.get('pathway_id').setValue(item ? item.pathway_id : null);
  }

  onChangeSubjectFrom(item): void {
    this.storeFormFrom.get('subject_id').setValue(item ? item.subject_id : null);
  }

  onChangeBookStatus(item): void {
    const bookStatusIds = item.map(i => i.status);
    this.storeFormFrom.get('status').setValue(bookStatusIds.length === 0 ? [] : bookStatusIds);
  }

  // TO
  onChangeAcademicYearTo(item): void {
    this.storeFormTo.get('academic_year').setValue(item ? item.academic_year : null);
    this.storeFormTo.get('period_id').setValue(item ? item.period_id : null);
    this.storeFormTo.get('angkatan').setValue(item ? item.angkatan : null);

    this.storeFormTo.get('school_level_id').setValue(null);
    this.storeFormTo.get('school_location_id').setValue(null);
    this.storeFormTo.get('year_level_id').setValue(null);
  }

  onChangeSchoolLevelAndLocationTo(item): void {
    this.storeFormTo.get('school_level_id').setValue(item ? item.school_level_id : null);
    this.storeFormTo.get('school_location_id').setValue(item ? item.school_location_id : null);

    this.storeFormTo.get('year_level_id').setValue(null);
  }

  onChangeYearLevelTo(item): void {
    this.storeFormTo.get('year_level_id').setValue(item ? item.year_level_id : null);
    this.storeFormTo.get('pathway_id').setValue(item ? item.pathway_id : null);
  }

  onChangeSubjectTo(item): void {
    this.storeFormTo.get('subject_id').setValue(item ? item.subject_id : null);
  }

  onCancel(): void {
    this.router.navigate(['../'], {relativeTo: this.route});
  }

  onSubmit(): void {
    this.loading.save = true;
    const data = {
      from: this.storeFormFrom.value,
      to: this.storeFormTo.value,
    };

    this.storeService.addFromExistingBook(data).subscribe((response: ApiModel<BookModel>) => {
      if (response.status) {
        this.toastr.success('[Book] Added from Existing!', code.success.success);
        this.onCancel();
      } else {
        this.toastr.danger(response.message, code.error.error);
      }
      this.loading.save = false;
    }, (error) => {
      this.toastr.danger(code.error.internal_server_error, code.error.error);
      this.loading.save = false;
    });
  }
}
