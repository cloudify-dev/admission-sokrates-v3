import { LibraryLocationModel } from '../../../../@core/data/library-location';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbToastrService } from '@nebular/theme';
import { LibraryService } from '../../../../@core/api/library.service';
import { ApiModel } from '../../../../@core/data/api';
import { code } from '../../../../@core/data/code';

@Component({
  selector: 'skr-location-edit',
  templateUrl: './location-edit.component.html',
  styleUrls: ['./location-edit.component.scss'],
})
export class LocationEditComponent implements OnInit {
  data: LibraryLocationModel = {};
  locationLoading = {
    get_location_detail: false,
    update_location_list: false,
  };
  locationSubscriber = {
    get_location_detail: null,
    update_location_list: null,
  };
  shelves = null;
  location_id: number = null;
  deletedShelves = [];
  error = null;
  form: FormGroup;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private toast: NbToastrService,
    private ref: ChangeDetectorRef,
    private libraryService: LibraryService,
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.getParameters();
  }

  initForm(): void {
    this.form = new FormGroup({
      school_location_id: new FormControl(null, Validators.required),
      location_name: new FormControl(null, Validators.required),
      location_email: new FormControl(null),
      location_website: new FormControl(null),
      location_phone: new FormControl(null),
      location_address: new FormControl(null),
      shelves: new FormArray([]),
    });
  }

  onChangeSchoolLocation(item): void {
    this.form.get('school_location_id').markAsTouched();
    this.form.get('school_location_id').setValue(item ? item.school_location_id : null);
  }

  onGetShelves(): FormArray {
    return this.form.get('shelves') as FormArray;
  }

  onPressShelve(data = null): FormGroup {
    return new FormGroup(
      {
        shelve_id: new FormControl(data ? data.shelve_id : null),
        shelve_name: new FormControl(data ? data.shelve_name : null, Validators.required),
      },
      Validators.required,
    );
  }

  onClickAddNewShelve(): void {
    this.onGetShelves().push(this.onPressShelve());
    const shelvesLength = this.onGetShelves().length;
  }
  onClickRemoveShelve(shelveIndex: number): void {
    this.deletedShelves.push(this.onGetShelves().at(shelveIndex).value);
    this.onGetShelves().removeAt(shelveIndex);
  }

  getParameters(): void {
    this.route.params.subscribe((param) => {
      this.location_id = param.location_id;
      this.getLocationDetail(param.location_id);
    });
  }

  getLocationDetail(location_id): void {
    this.locationLoading.get_location_detail = true;

    if (this.locationSubscriber.get_location_detail) {
      this.locationSubscriber.get_location_detail.unsubscribe();
    }

    this.locationSubscriber.get_location_detail = this.libraryService.locationDetail(location_id).subscribe(
      (responses: ApiModel<LibraryLocationModel>) => {
        if (responses.status) {
          this.data = responses.data;
          this.form.patchValue({
            school_location_id: +this.data.school_location_id,
            location_name: this.data.location_name,
            location_email: this.data.location_email,
            location_phone: this.data.location_phone,
            location_website: this.data.location_website,
            location_address: this.data.location_address,
          });
          this.shelves = this.data.shelves;
          const shelves = this.onGetShelves();
          for (const i of this.shelves) {
            shelves.push(this.onPressShelve(i));
          }
        } else {
          this.error = responses.message;
          this.data = null;
          this.toast.danger(this.error, code.error.error);
        }
        this.locationLoading.get_location_detail = false;
        this.ref.detectChanges();
      },
      (error) => {
        this.locationLoading.get_location_detail = false;
        this.data = null;
        this.error = code.error.internal_server_error;
        this.toast.danger(this.error, code.error.error);
        this.ref.detectChanges();
      },
    );
  }

  onSave(): void {
    this.locationLoading.update_location_list = true;

    this.form.addControl('deleted_shelves', new FormControl(this.deletedShelves));

    if (this.locationSubscriber.update_location_list) {
      this.locationSubscriber.update_location_list.unsubscribe();
    }

    this.locationSubscriber.update_location_list = this.libraryService
      .locationUpdate(this.location_id, this.form.value)
      .subscribe(
        (responses: ApiModel<LibraryLocationModel>) => {
          if (responses.status) {
            this.toast.success('Location Successfully Edited', code.success.success);
            this.router.navigate(['../../'], { relativeTo: this.route });
          } else {
            this.error = responses.message;
            this.toast.danger(responses.message, code.error.error);
          }
          this.locationLoading.update_location_list = false;
          this.ref.detectChanges();
        },
        (error) => {
          this.error = code.error.internal_server_error;
          this.locationLoading.update_location_list = false;
          this.toast.danger(this.error, code.error.error);
          this.ref.detectChanges();
        },
      );
  }

  onCancel() {
    this.router.navigate(['../../'], { relativeTo: this.route });
  }
}
