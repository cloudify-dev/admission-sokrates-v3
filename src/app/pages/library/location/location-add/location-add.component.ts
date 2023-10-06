import { NbToastrService } from '@nebular/theme';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { code } from '../../../../@core/data/code';
import { LibraryService } from '../../../../@core/api/library.service';
import { LibraryLocationModel } from '../../../../@core/data/library-location';

@Component({
  selector: 'skr-location-add',
  templateUrl: './location-add.component.html',
  styleUrls: ['./location-add.component.scss'],
})
export class LocationAddComponent implements OnInit {
  data: LibraryLocationModel = {};
  form: FormGroup;
  error: string;
  locationLoading = {
    add_location_list: false,
  };
  locationSubscriber = {
    add_location_list: null,
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private toast: NbToastrService,
    private libraryService: LibraryService,
    private ref: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.initForm();
  }

  initForm(): void {
    this.form = new FormGroup({
      school_level_id: new FormControl(null, Validators.required),
      school_location_id: new FormControl(null, Validators.required),
      location_name: new FormControl(null, Validators.required),
      location_email: new FormControl(null),
      location_website: new FormControl(null),
      location_phone: new FormControl(null),
      location_address: new FormControl(null),
      shelves: new FormArray([]),
    });
    const shelves = this.onGetShelves();
    shelves.push(this.onPressShelve());
  }

  onChangeSchoolLocation(item): void {
    this.form.get('school_location_id').markAsTouched();
    this.form.get('school_location_id').setValue(item ? item.school_location_id : null);
    this.form.get('school_level_id').markAsTouched();
    this.form.get('school_level_id').setValue(item ? item.school_level_id : null);
  }

  onGetShelves(): FormArray {
    return this.form.get('shelves') as FormArray;
  }

  onPressShelve(): FormGroup {
    return new FormGroup(
      {
        shelve_name: new FormControl(null, Validators.required),
      },
      Validators.required,
    );
  }

  onClickAddNewShelve(): void {
    this.onGetShelves().push(this.onPressShelve());
    const shelvesLength = this.onGetShelves().length;
  }

  onClickRemoveShelve(shelveIndex: number): void {
    this.onGetShelves().removeAt(shelveIndex);
  }

  onSave(): void {
    this.locationLoading.add_location_list = true;

    if (this.locationSubscriber.add_location_list) {
      this.locationSubscriber.add_location_list.unsubscribe();
    }
    this.ref.detectChanges();
    this.locationSubscriber.add_location_list = this.libraryService.locationAdd(this.form.value).subscribe(
      (responses) => {
        if (responses.status) {
          this.toast.success('Location Successfully Added', code.success.success);
          this.router.navigate(['../'], { relativeTo: this.route });
        } else {
          this.toast.danger(responses.message, code.error.error);
        }
        this.locationLoading.add_location_list = false;
        this.ref.detectChanges();
      },
      (error) => {
        this.toast.danger(code.error.internal_server_error, code.error.error);
        this.locationLoading.add_location_list = false;
        this.ref.detectChanges();
      },
    );
  }

  onCancel() {
    this.router.navigate(['../'], { relativeTo: this.route });
  }
}
