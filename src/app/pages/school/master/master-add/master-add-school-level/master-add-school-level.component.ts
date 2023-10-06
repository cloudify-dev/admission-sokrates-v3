import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {AcademicService} from '../../../../../@core/api/academic.service';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../../../../@core/data/code';

@Component({
  selector: 'skr-master-add-school-level',
  templateUrl: './master-add-school-level.component.html',
  styleUrls: ['./master-add-school-level.component.scss'],
})
export class MasterAddSchoolLevelComponent implements OnInit {

  schoolLevelForm: FormGroup;
  error = null;
  loading = {
    schoolLevel: false,
  };
  saving = {
    schoolLevel: false,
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
    this.initSchoolLevelForm();
  }

  initSchoolLevelForm() {
    this.schoolLevelForm = new FormGroup({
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

  onSubmitSchoolLevel(event) {
    if (event) {
      if (this.schoolLevelForm.invalid) {
        return;
      }
      this.loading.schoolLevel = true;
      this.saving.schoolLevel = true;
      this.academicService.masterSchoolLevelCreate(
        this.schoolLevelForm.value,
      ).subscribe(response => {
        if (response.status) {
          this.toastr.success('Success Add New School Level', 'Success');
          this.router.navigate(['../'], {relativeTo: this.route});
        } else {
          this.error = response.message;
          this.toastr.danger(response.message);
        }
        this.loading.schoolLevel = false;
        this.saving.schoolLevel = false;
      }, error => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error);
        this.loading.schoolLevel = false;
        this.saving.schoolLevel = false;
      });
    }
  }

  onCancel() {
    this.router.navigate(['../'], {relativeTo: this.route});
  }

}
