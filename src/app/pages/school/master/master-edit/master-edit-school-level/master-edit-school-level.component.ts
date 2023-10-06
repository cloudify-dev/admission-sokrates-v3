import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormBuilder, FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbDialogService, NbToastrService} from '@nebular/theme';
import {AcademicService} from '../../../../../@core/api/academic.service';
import {code} from '../../../../../@core/data/code';

@Component({
  selector: 'skr-master-edit-school-level',
  templateUrl: './master-edit-school-level.component.html',
  styleUrls: ['./master-edit-school-level.component.scss'],
})
export class MasterEditSchoolLevelComponent implements OnInit {

  schoolLevelID = null;
  error = null;
  schoolLevelForm: FormGroup;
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
    this.initSchoolLevelForm();
    this.route.params.subscribe(params => {
      this.schoolLevelID = +params.id;
      this.getSchoolLevelData();
    });
  }
  initSchoolLevelForm() {
    this.schoolLevelForm = new FormGroup({
      'school_level_id': new FormControl(null),
      'school_level_name': new FormControl(null, {
        validators: [
          Validators.required,
        ],
      }),
      'school_level_description': new FormControl(null, {
          validators: [
            Validators.required,
          ],
        },
      ),
      'order_number': new FormControl(0, {
          validators: [
            Validators.required,
          ],
        },
      ),
    });
  }
  getSchoolLevelData() {
    this.isLoading = true;
    this.academicService.masterSchoolLevelDetail(this.schoolLevelID)
      .subscribe(response => {
        if (response.status) {
          const schoolLevel = response.data;
          this.schoolLevelForm.patchValue({
            school_level_id: schoolLevel.school_level_id,
            school_level_name: schoolLevel.school_level_name,
            school_level_description: schoolLevel.school_level_description,
            order_number: schoolLevel.order_number,
          });
        } else {
          this.error = response.message;
          this.toastr.danger(response.message);
        }
        this.isLoading = false;
        this.ref.detectChanges();
      }, error => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error);
        this.isLoading = false;
      });
    this.isLoading = false;
  }
  onSubmitSchoolLevel(event) {
    if (event) {
      if (this.schoolLevelForm.invalid) {
        return;
      }
      this.isLoading = true;
      this.isSaving = true;
      this.academicService.masterSchoolLevelUpdate(
        this.schoolLevelID, {
          ...this.schoolLevelForm.value,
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
