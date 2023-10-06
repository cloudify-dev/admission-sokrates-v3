import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {AcademicService} from '../../../../../@core/api/academic.service';
import {PathwayModel} from '../../../../../@core/data/pathway';
import {code} from '../../../../../@core/data/code';

@Component({
  selector: 'skr-master-edit-pathway',
  templateUrl: './master-edit-pathway.component.html',
  styleUrls: ['./master-edit-pathway.component.scss'],
})
export class MasterEditPathwayComponent implements OnInit {

  pathwayForm: FormGroup;
  dummy = [
    {
      pathway_id: 1,
      pathway_name: 'nama pathway satu',
      pathway_description: 'desc pathway satu',
    },
    {
      pathway_id: 2,
      pathway_name: 'nama pathway dua',
      pathway_description: 'desc pathway dua',
    },
  ];
  pathway: PathwayModel;
  loading = {
    get_pathway: false,
    save: false,
  };
  pathwayId: number;
  error = null;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
    private academicService: AcademicService,
  ) { }

  ngOnInit(): void {
    this.initPathwayForm();
    this.route.params
      .subscribe(params => {
        this.pathwayId = +params.id;

        this.getPathway(this.pathwayId);
      });
  }

  initPathwayForm() {
    this.pathwayForm = new FormGroup({
      'pathway_id': new FormControl(null),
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

  getPathway(id: number): void {
    this.loading.get_pathway = true;
    this.academicService.schoolMasterGetPathwayDetail(id)
      .subscribe(response => {
        if (response.status) {
          this.pathway = response.data;
          this.pathwayForm.patchValue({
            pathway_id: this.pathway.pathway_id,
            pathway_name: this.pathway.pathway_name,
            pathway_description: this.pathway.pathway_description,
          });
        } else {
          this.error = response.message;
          this.toastr.danger(this.error);
        }
        this.loading.get_pathway = false;
        this.ref.detectChanges();
      }, error => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(this.error);
        this.loading.get_pathway = false;
        this.ref.detectChanges();
      });
  }

  onCancel() {
    this.router.navigate(['../../'], {relativeTo: this.route});
  }

  onSubmitPathway(event) {
    if (event) {
      if (this.pathwayForm.invalid) {
        return;
      }
      this.loading.save = true;
      this.academicService.schoolMasterUpdatePathway(
        this.pathwayId,
        this.pathwayForm.value,
      ).subscribe(response => {
        if (response.status) {
          // console.log(response.data);
          this.toastr.success('Berhasil simpan data', 'Success');

          this.router.navigate(['../../'], {relativeTo: this.route});
        } else {
          this.error = response.message;
          this.toastr.danger(this.error);
        }
        this.loading.save = false;
        this.ref.detectChanges();
      }, error => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(this.error);
        this.loading.save = false;
        this.ref.detectChanges();
      });
    }
  }
}
