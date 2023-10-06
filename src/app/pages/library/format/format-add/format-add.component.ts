import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {NbToastrService} from '@nebular/theme';
import {ActivatedRoute, Router} from '@angular/router';
import {LibraryService} from '../../../../@core/api/library.service';
import {ApiModel} from '../../../../@core/data/api';
import {LibraryFormat} from '../../../../@core/data/library-format';
import {code} from '../../../../@core/data/code';

@Component({
  selector: 'skr-format-add',
  templateUrl: './format-add.component.html',
  styleUrls: ['./format-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormatAddComponent implements OnInit {

  form: FormGroup;

  loading = {
    save: false,
  };

  constructor(
    private toastr: NbToastrService,
    private router: Router,
    private route: ActivatedRoute,
    private libraryService: LibraryService,
    private ref: ChangeDetectorRef,
  ) { }

  ngOnInit(): void {
    this.initForm();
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
    this.form.controls['library_location_id'].setValue(item ? +item.location_id : null);
  }

  onSave(): void {
    this.loading.save = true;
    this.libraryService
      .formatAdd(this.form.value)
      .subscribe((response: ApiModel<LibraryFormat>) => {
        if (response.status) {
          this.toastr.success('Library Format Successfully Added!', code.success.success);
          this.router.navigate(['../'], {relativeTo: this.route});
        } else {
          this.toastr.danger(response.message, code.error.error);
        }
        this.loading.save = false;
        this.ref.detectChanges();
      }, (error) => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.save = false;
        this.ref.detectChanges();
      });
  }
}


