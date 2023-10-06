import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { NbToastrService } from '@nebular/theme';
import { ActivatedRoute, Router } from '@angular/router';
import { code } from '../../../../@core/data/code';
import { LibraryPublisherModel } from '../../../../@core/data/library-publisher';
import { LibraryService } from '../../../../@core/api/library.service';
import { ApiModel } from '../../../../@core/data/api';
import { LibraryLocationModel } from '../../../../@core/data/library-location';

@Component({
  selector: 'skr-publisher-edit',
  templateUrl: './publisher-edit.component.html',
  styleUrls: ['./publisher-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PublisherEditComponent implements OnInit {
  data: LibraryPublisherModel;
  rows: Array<LibraryLocationModel>;

  publisherLoading = {
    get_publisher_detail: false,
    publisher_save: false,
    get_library_location_List: false,
  };
  publisherSubscriber = {
    get_publisher_detail: null,
    get_library_location: null,
    update_publisher_list: null,
  };
  contactPersons = null;
  deletedContactPersons = [];
  error = null;
  form: FormGroup;
  publisher_id: number = null;
  constructor(
    private toast: NbToastrService,
    private libraryService: LibraryService,
    private router: Router,
    private route: ActivatedRoute,
    private ref: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.getParameters();
    this.getLibraryLocationList();
  }

  initForm(): void {
    this.form = new FormGroup({
      library_location_id: new FormControl(null, Validators.required),
      library_location_name: new FormControl(null, Validators.required),
      publisher_name: new FormControl(null, Validators.required),
      publisher_address: new FormControl(null, Validators.required),
      publisher_city: new FormControl(null, Validators.required),
      publisher_phone: new FormControl(null, Validators.required),
      publisher_fax: new FormControl(null),
      publisher_email: new FormControl(null, Validators.required),
      publisher_website: new FormControl(null),
      contact_persons: new FormArray([]),
    });
  }

  onTouch(item): void {
    this.form.get('library_location__id').markAsTouched();
    this.form.get('library_location__id').setValue(item ? item.location_id : null);
    this.form.get('library_location__name').markAsTouched();
    this.form.get('library_location__name').setValue(item ? item.location_name : null);
  }

  getParameters(): void {
    this.route.params.subscribe((param) => {
      this.publisher_id = param.publisher_id;
      this.getDetail();
    });
  }

  getDetail(): void {
    this.publisherLoading.get_publisher_detail = true;

    if (this.publisherSubscriber.get_publisher_detail) {
      this.publisherSubscriber.get_publisher_detail.unsubscribe();
    }

    this.publisherSubscriber.get_publisher_detail = this.libraryService.publisherDetail(this.publisher_id).subscribe(
      (responses: ApiModel<LibraryPublisherModel>) => {
        if (responses.status) {
          this.data = responses.data;
          this.form.patchValue({
            library_location_id: this.data.library_location_id,
            library_location_name: this.data.library_location_name,
            publisher_name: this.data.publisher_name,
            publisher_address: this.data.publisher_address,
            publisher_city: this.data.publisher_city,
            publisher_phone: this.data.publisher_phone,
            publisher_fax: this.data.publisher_fax,
            publisher_email: this.data.publisher_email,
            publisher_website: this.data.publisher_website,
          });
          this.contactPersons = this.data.contact_persons;
          const contact_persons = this.onGetContactPersons();
          for (const i of this.contactPersons) {
            contact_persons.push(this.onPressContactPerson(i));
          }
        } else {
          this.error = responses.message;
          this.toast.danger(responses.message, code.error.error);
        }
        this.publisherLoading.get_publisher_detail = false;
        this.ref.detectChanges();
      },
      (error) => {
        this.error = code.error.internal_server_error;
        this.publisherLoading.get_publisher_detail = false;
        this.toast.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
      },
    );
  }

  getLibraryLocationList(): void {
    this.publisherLoading.get_library_location_List = true;

    if (this.publisherSubscriber.get_library_location) {
      this.publisherSubscriber.get_library_location.unsubscribe();
    }

    this.publisherSubscriber.get_library_location = this.libraryService.locationList(null, null).subscribe(
      (responses: ApiModel<LibraryLocationModel[]>) => {
        if (responses.status) {
          this.rows = responses.data;
        } else {
          this.toast.danger(responses.message, code.error.error);
        }
        this.publisherLoading.get_library_location_List = false;
        this.ref.detectChanges();
      },
      (error) => {
        this.toast.danger(code.error.internal_server_error, code.error.error);
        this.publisherLoading.get_library_location_List = false;
        this.ref.detectChanges();
      },
    );
  }

  onGetContactPersons(): FormArray {
    return this.form.get('contact_persons') as FormArray;
  }
  onPressContactPerson(data = null): FormGroup {
    return new FormGroup(
      {
        contact_id: new FormControl(data ? data.contact_id : null),
        contact_name: new FormControl(data ? data.contact_name : null, Validators.required),
        contact_phone: new FormControl(data ? data.contact_phone : null, Validators.required),
        contact_position: new FormControl(data ? data.contact_position : null, Validators.required),
        contact_email: new FormControl(data ? data.contact_email : null, Validators.required),
      },
      Validators.required,
    );
  }
  onClickAddNewContactPerson(): void {
    this.onGetContactPersons().push(this.onPressContactPerson());
    const contactPersonsLength = this.onGetContactPersons().length;
  }
  onClickRemoveContactPerson(contactPersonIndex: number): void {
    this.deletedContactPersons.push(this.onGetContactPersons().at(contactPersonIndex).value);
    this.onGetContactPersons().removeAt(contactPersonIndex);
  }

  onSave(): void {
    this.publisherLoading.publisher_save = true;

    // const deleted = {
    //   ...this.form.value,
    //   deleted_contact_persons: this.deletedContactPersons,
    // };

    this.form.addControl('deleted_contact_persons', new FormControl(this.deletedContactPersons));

    if (this.publisherSubscriber.update_publisher_list) {
      this.publisherSubscriber.update_publisher_list.unsubscribe();
    }

    this.publisherSubscriber.update_publisher_list = this.libraryService
      .publisherEdit(this.form.value, this.publisher_id)
      .subscribe(
        (responses: ApiModel<LibraryPublisherModel>) => {
          if (responses.status) {
            this.toast.success('Publisher Successfully Edited', code.success.success);
            this.router.navigate(['../../'], { relativeTo: this.route });
          } else {
            this.error = responses.message;
            this.toast.danger(responses.message, code.error.error);
          }
          this.publisherLoading.publisher_save = false;
          this.ref.detectChanges();
        },
        (error) => {
          this.error = code.error.internal_server_error;
          this.publisherLoading.publisher_save = false;
          this.toast.danger(this.error, code.error.error);
          this.ref.detectChanges();
        },
      );
  }
}
