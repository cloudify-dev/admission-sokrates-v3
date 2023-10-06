import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {AcademicService} from '../../../../../@core/api/academic.service';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../../../../@core/data/code';

@Component({
  selector: 'skr-master-add-year-level',
  templateUrl: './master-add-year-level.component.html',
  styleUrls: ['./master-add-year-level.component.scss'],
})
export class MasterAddYearLevelComponent implements OnInit {

  yearLevelForm: FormGroup;
  error = null;
  loading = {
    yearLevel: false,
  };
  saving = {
    yearLevel: false,
  };

  constructor(
    private ref: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
    private academicService: AcademicService,
    private toastr: NbToastrService,
  ) {
  }

  ngOnInit(): void {
    this.initYearLevelForm();
  }

  initYearLevelForm() {
    this.yearLevelForm = new FormGroup({
      'year_level_name': new FormControl(null, {
        validators: [
          Validators.required,
        ],
      }),
      'year_level_description': new FormControl(null, {
        validators: [
          Validators.required,
        ],
      }),
    });
  }

  onSubmitYearLevel(event) {
    if (event) {
      if (this.yearLevelForm.invalid) {
        return;
      }
      this.loading.yearLevel = true;
      this.saving.yearLevel = true;
      this.academicService.masterYearLevelCreate(
        this.yearLevelForm.value,
      ).subscribe(response => {
        if (response.status) {
          this.toastr.success('Success Add New Year Level', 'Success');
          this.router.navigate(['../'], {relativeTo: this.route});
        } else {
          this.error = response.message;
          this.toastr.danger(response.message);
        }
        this.loading.yearLevel = false;
        this.saving.yearLevel = false;
      }, error => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error);
        this.loading.yearLevel = false;
        this.saving.yearLevel = false;
      });
    }
  }

  onCancel() {
    this.router.navigate(['../'], {relativeTo: this.route});
  }

}
