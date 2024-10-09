import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  Input,
  ChangeDetectorRef,
  Output,
  EventEmitter, OnChanges, SimpleChanges,
} from '@angular/core';
import {AdmissionService} from '../../api/admission.service';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../data/code';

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
  isMultiple = false;

  @Input()
  isDisabled = false;

  @Output()
  customFormChanged = new EventEmitter();

  loading = false;
  subscriber = null;

  items = [
    {
      custom_registration_form_name: 'Default Form',
      custom_registration_form_id: -1,
    },
  ];
  item = null;

  error = null;

  constructor(
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
  ) {
  }

  ngOnInit(): void {
    this.getCustomForms();
  }

  onChangeCustomForm(item): void {
    if (!this.item) {
      this.item = null;
      this.customFormChanged.emit(null);
      this.ref.detectChanges();
      return;
    }

    this.customFormChanged.emit(item);
    this.ref.detectChanges();
  }

  getCustomForms(): void {
    if (this.isDisabled) {
      return;
    }

    if (this.subscriber) {
      this.subscriber.unsubscribe();
    }

    this.loading = true;
    this.subscriber =
      this
        .admissionService
        .customFormList({size: 9999, offset: 0, sorts: '[]', search: null})
        .subscribe(res => {
          if (res.status) {
            this.items.push(...res.data);
            console.log(99999, this.formId);
            if (this.formId) {
              console.log(2193, this.formId);
              const formIdSelected = this.items.find((customForms) => +customForms.custom_registration_form_id === +this.formId);
              if (formIdSelected) {
                console.log(932, formIdSelected);
                this.item = formIdSelected;
                this.onChangeCustomForm(this.item);
              }
            }
          } else {
            this.toastr.danger(res.message, code.error.error);
          }

          this.loading = false;
          this.ref.detectChanges();
        }, err => {
          this.loading = false;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        });
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.item = null;
    this.items = [];

    if (
      changes.isDisabled
      || changes.custom_registration_form_id
      || changes.form_id
      || changes.formId
    ) {
      this.getCustomForms();
    }
  }
}
