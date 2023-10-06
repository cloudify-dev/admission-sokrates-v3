import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {AcademicService} from '../../../../../@core/api/academic.service';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../../../../@core/data/code';

@Component({
  selector: 'skr-master-add-pathway',
  templateUrl: './master-add-pathway.component.html',
  styleUrls: ['./master-add-pathway.component.scss'],
})
export class MasterAddPathwayComponent implements OnInit {

  pathwayForm: FormGroup;
  loading = {
    cancel: false,
    submit: false,
  };
  error = null;

  constructor(
    private ref: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
    private academicService: AcademicService,
    private toastr: NbToastrService,
  ) {
  }

  ngOnInit(): void {
    this.initPathwayForm();
  }

  initPathwayForm() {
    this.pathwayForm = new FormGroup({
      'pathway_name': new FormControl(null, {
        validators: [
          Validators.required,
        ],
      }),
      'pathway_description': new FormControl(null, {
        validators: [
          Validators.required,
        ],
      }),
    });
  }

  onCancel() {
    this.router.navigate(['../'], {relativeTo: this.route});
  }

  onSubmitPathway(event) {
    if (event) {
      if (this.pathwayForm.invalid) {
        return;
      }
      this.loading.submit = true;
      this.academicService.schoolMasterCreatePathway(
        this.pathwayForm.value,
      ).subscribe(response => {
        if (response.status) {
          // console.log(response.data);
          this.toastr.success('Berhasil simpan data', 'Success');

          this.router.navigate(['../'], {relativeTo: this.route});
        } else {
          this.error = response.message;
          this.toastr.danger(this.error);
        }
        this.loading.submit = false;
        this.ref.detectChanges();
      }, error => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(this.error);
        this.loading.submit = false;
        this.ref.detectChanges();
      });
    }
  }
}
