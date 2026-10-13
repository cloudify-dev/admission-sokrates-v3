import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  Input,
  ChangeDetectorRef,
  Output,
  EventEmitter,
  OnChanges,
  SimpleChanges,
} from '@angular/core';
import { AdmissionService } from '../../api/admission.service';
import { NbToastrService } from '@nebular/theme';
import { code } from '../../data/code';

@Component({
  selector: 'skr-select-custom-form',
  templateUrl: './select-custom-form.component.html',
  styleUrls: ['./select-custom-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectCustomFormComponent implements OnInit, OnChanges {
  @Input()
  placeholder = 'Custom Registration Form';

  @Input()
  formId = null;

  @Input()
  schoolLocationId = null;

  @Input()
  schoolLocationIds = null;

  @Input()
  isMultiple = false;

  @Input()
  isDisabled = false;

  @Output()
  customFormChanged = new EventEmitter();

  loading = false;
  subscriber = null;
  initialized = false;

  items = [];
  item = null;

  error = null;

  constructor(
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.initialized = true;
    this.getCustomForms(true);
  }

  onChangeCustomForm(selectedItem: any): void {
    if (selectedItem === null || selectedItem === undefined || selectedItem === '') {
      this.item = null;
      this.customFormChanged.emit(null);
      this.ref.detectChanges();
      return;
    }

    this.item = selectedItem ? +selectedItem.custom_registration_form_id : null;
    this.customFormChanged.emit(selectedItem || null);
    this.ref.detectChanges();
  }

  getCustomForms(emitSelection = false): void {
    if (this.isDisabled) {
      return;
    }

    if (this.subscriber) {
      this.subscriber.unsubscribe();
    }

    this.loading = true;
    const params: any = { size: 9999, offset: 0, sorts: '[]', search: null };
    if (this.schoolLocationIds) {
      params.school_location_ids = this.schoolLocationIds;
    } else if (this.schoolLocationId) {
      params.school_location_id = this.schoolLocationId;
    }

    this.subscriber = this.admissionService
      .customFormList(params)
      .subscribe(
        (res) => {
          if (res.status) {
            this.items = [
              {
                custom_registration_form_name: 'Default Form',
                custom_registration_form_id: -1,
              },
              ...res.data,
            ];
            this.syncSelectedFormId();
            if (emitSelection) {
              this.emitSelectedForm();
            }
          } else {
            this.toastr.danger(res.message, code.error.error);
          }

          this.loading = false;
          this.ref.detectChanges();
        },
        (err) => {
          this.loading = false;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        },
      );
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (!this.initialized) {
      return;
    }

    if (changes.isDisabled || changes.schoolLocationId || changes.schoolLocationIds) {
      this.getCustomForms(true);
      return;
    }

    if (changes.formId) {
      if (this.items.length) {
        this.syncSelectedFormId();
      } else {
        this.getCustomForms();
      }
    }
  }

  private syncSelectedFormId(): void {
    const hasFormId = this.formId !== null && this.formId !== undefined && this.formId !== '';
    const selectedId = hasFormId ? this.formId : -1;
    const selectedItem = this.items.find((customForm) => +customForm.custom_registration_form_id === +selectedId);

    this.item = selectedItem ? selectedItem.custom_registration_form_id : null;
    this.ref.detectChanges();
  }

  private emitSelectedForm(): void {
    if (this.item === null || this.item === undefined || this.item === '') {
      this.customFormChanged.emit(null);
      return;
    }

    const selectedItem = this.items.find((customForm) => +customForm.custom_registration_form_id === +this.item);
    this.customFormChanged.emit(selectedItem || null);
  }
}
