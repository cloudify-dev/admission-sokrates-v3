import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {NbToastrService} from '@nebular/theme';
import {ActivatedRoute, Router} from '@angular/router';
import {code} from '../../../../@core/data/code';
import {LibraryFormat} from '../../../../@core/data/library-format';
import {LibraryService} from '../../../../@core/api/library.service';
import {ApiModel} from '../../../../@core/data/api';

@Component({
  selector: 'skr-format-edit',
  templateUrl: './format-edit.component.html',
  styleUrls: ['./format-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormatEditComponent implements OnInit {

  format: LibraryFormat;

  loading = {
    get_detail: false,
    save: false,
  };

  formatId = null;
  error = null;

  form: FormGroup;

  constructor(
    private toastr: NbToastrService,
    private router: Router,
    private route: ActivatedRoute,
    private libraryService: LibraryService,
    private ref: ChangeDetectorRef,
  ) { }

  ngOnInit(): void {
    this.initForm();
    this.getParams();
  }

  getParams(): void {
    this.route.params
      .subscribe(params => {
        this.formatId = params.format_id;
        this.getFormat();
      });
  }

  getFormat(): void {
    this.loading.get_detail = true;
    this.libraryService
      .formatDetail(this.formatId)
      .subscribe((response: ApiModel<LibraryFormat>) => {
        if (response.status) {
          this.format = response.data;
          this.form.patchValue({
            library_location_id: +this.format.location_id,
            format_name: this.format.format_name,
            format_description: this.format.format_description,
          });
        } else {
          this.error = response.message;
          this.toastr.danger(response.message, code.error.error);
        }
        this.loading.get_detail = false;
        this.ref.detectChanges();
      }, (error) => {
        this.error = code.error.internal_server_error;
        this.loading.get_detail = false;
        this.toastr.danger(this.error, code.error.error);
        this.ref.detectChanges();
      });
  }

  initForm(): void {
    this.form = new FormGroup({
      library_location_id: new FormControl(null, Validators.required),
      format_name: new FormControl(null, Validators.required),
      format_description: new FormControl(null, Validators.required),
    });
  }

  onChangeLibraryLocation(item): void {
    this.form.controls['library_location_id'].markAsTouched();
    this.form.controls['library_location_id'].setValue(item ? item.library_location_id : null);
  }

  onSave(): void {
    this.loading.save = true;
    this.libraryService
      .formatEdit(this.formatId, this.form.value)
      .subscribe((response: ApiModel<LibraryFormat>) => {
        if (response.status) {
          this.toastr.success('Library Format Successfully Edited!', code.success.success);
          this.router.navigate(['../../'], {relativeTo: this.route});
        } else {
          this.error = response.message;
          this.toastr.danger(response.message, code.error.error);
        }
        this.loading.save = false;
        this.ref.detectChanges();
      }, (error) => {
        this.loading.save = false;
        this.error = code.error.internal_server_error;
        this.toastr.danger(this.error, code.error.error);
        this.ref.detectChanges();
      });
  }
}
