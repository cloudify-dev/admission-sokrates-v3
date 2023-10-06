import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormBuilder, FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbDialogService, NbToastrService} from '@nebular/theme';
import {AcademicService} from '../../../../../@core/api/academic.service';
import {code} from '../../../../../@core/data/code';

@Component({
  selector: 'skr-master-edit-year-level',
  templateUrl: './master-edit-year-level.component.html',
  styleUrls: ['./master-edit-year-level.component.scss'],
})
export class MasterEditYearLevelComponent implements OnInit {

  yearLevelID = null;
  error = null;
  yearLevelForm: FormGroup;
  isLoading = true;
  isSaving = false;
  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private formBuilder: FormBuilder,
    private academicService: AcademicService,
    private dialogService: NbDialogService,
    private ref: ChangeDetectorRef,
  ) { }

  ngOnInit(): void {
    this.initYearLevelForm();
    this.route.params.subscribe(params => {
      this.yearLevelID = +params.id;
      this.getYearLevelData();
    });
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

  getYearLevelData() {
    this.isLoading = true;
    this.academicService.masterYearLevelDetail(this.yearLevelID)
      .subscribe(response => {
        if (response.status) {
          const yearLevel = response.data;
          this.yearLevelForm.patchValue({
            year_level_id: yearLevel.year_level_id,
            year_level_name: yearLevel.year_level_name,
            year_level_description: yearLevel.year_level_description,
          });
        } else {
          this.error = response.message;
          this.toastr.danger(response.message);
        }
        this.isLoading = false;
      }, error => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error);
        this.isLoading = false;
      });
    this.isLoading = false;
  }
  onSubmitYearLevel(event) {
    if (event) {
      if (this.yearLevelForm.invalid) {
        return;
      }
      this.isLoading = true;
      this.isSaving = true;
      this.academicService.masterYearLevelUpdate(
        this.yearLevelID, {
          ...this.yearLevelForm.value,
        }).subscribe(response => {
        if (response.status) {
          this.toastr.success('Success Edit Selected Data', 'Success');
          this.onCancel(event);
        } else {
          this.error = response.message;
          this.toastr.danger(response.message);
        }
        this.isLoading = false;
        this.isSaving = false;
        this.ref.detectChanges();
      }, error => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error);
        this.isLoading = false;
        this.isSaving = false;
      });

    }
  }

  onCancel(event) {
    if (event) {
      this.router.navigate(['.'], {relativeTo: this.route.parent});
    }
  }

}
