import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { NbToastrService } from '@nebular/theme';
import { ActivatedRoute, Router } from '@angular/router';
import { code } from '../../../../@core/data/code';
import { LibraryService } from '../../../../@core/api/library.service';
import { LibraryPublisherModel } from '../../../../@core/data/library-publisher';
import { ApiModel } from '../../../../@core/data/api';
import { LibraryLocationModel } from '../../../../@core/data/library-location';

@Component({
  selector: 'skr-publisher-add',
  templateUrl: './publisher-add.component.html',
  styleUrls: ['./publisher-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PublisherAddComponent implements OnInit {
  data: LibraryPublisherModel[];
  rows: Array<LibraryLocationModel>;

  form: FormGroup;
  publisher_loading = {
    publisher_save: false,
    get_library_location_List: false,
  };
  publisherSubscriber = {
    get_library_location: null,
    add_publisher_list: null,
  };

  constructor(
    private toast: NbToastrService,
    private router: Router,
    private route: ActivatedRoute,
    private libraryService: LibraryService,
    private ref: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.initForm();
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
    const contact_persons = this.onGetContactPersons();
    contact_persons.push(this.onPressContactPerson());
  }

  getLibraryLocationList(): void {
    this.publisher_loading.get_library_location_List = true;

    if (this.publisherSubscriber.get_library_location) {
      this.publisherSubscriber.get_library_location.unsubscribe();
    }

    this.libraryService.locationList(null, null).subscribe(
      (responses: ApiModel<LibraryLocationModel[]>) => {
        if (responses.status) {
          this.rows = responses.data;
        } else {
          this.toast.danger(responses.message, code.error.error);
        }
        this.publisher_loading.get_library_location_List = false;
        this.ref.detectChanges();
      },
      (error) => {
        this.toast.danger(code.error.internal_server_error, code.error.error);
        this.publisher_loading.get_library_location_List = false;
        this.ref.detectChanges();
      },
    );
  }

  onchangeLibrary(item): void {
    this.form.get('library_location_id').markAsTouched();
    this.form.get('library_location_id').setValue(item ? item.location_id : null);
    this.form.get('library_location_name').markAsTouched();
    this.form.get('library_location_name').setValue(item ? item.location_name : null);
  }

  onSave(): void {
    this.publisher_loading.publisher_save = true;

    if (this.publisherSubscriber.add_publisher_list) {
      this.publisherSubscriber.add_publisher_list.unsubscribe();
    }

    this.ref.detectChanges();
    this.publisherSubscriber.add_publisher_list = this.libraryService.publisherAdd(this.form.value).subscribe(
      (responses: ApiModel<LibraryPublisherModel>) => {
        if (responses.status) {
          this.toast.success('Publisher Successfully Added', code.success.success);
          this.router.navigate(['../'], { relativeTo: this.route });
        } else {
          this.toast.danger(responses.message, code.error.error);
        }
        this.publisher_loading.publisher_save = false;
      },
      (error) => {
        this.toast.danger(code.error.internal_server_error, code.error.error);
        this.publisher_loading.publisher_save = false;
      },
    );
  }

  onGetContactPersons(): FormArray {
    return this.form.get('contact_persons') as FormArray;
  }
  onPressContactPerson(): FormGroup {
    return new FormGroup(
      {
        contact_name: new FormControl(null, Validators.required),
        contact_phone: new FormControl(null, Validators.required),
        contact_position: new FormControl(null, Validators.required),
        contact_email: new FormControl(null, Validators.required),
      },
      Validators.required,
    );
  }
  onClickAddNewContactPerson(): void {
    this.onGetContactPersons().push(this.onPressContactPerson());
    const contactPersonsLength = this.onGetContactPersons().length;
  }
  onClickRemoveContactPerson(contactPersonIndex: number): void {
    this.onGetContactPersons().removeAt(contactPersonIndex);
  }
}
