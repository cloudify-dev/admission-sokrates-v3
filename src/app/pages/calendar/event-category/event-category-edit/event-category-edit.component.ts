import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {DateService} from '../../../../@core/api/date.service';
import {code} from '../../../../@core/data/code';
import {TranslateService} from '@ngx-translate/core';

@Component({
  selector: 'skr-event-category-edit',
  templateUrl: './event-category-edit.component.html',
  styleUrls: ['./event-category-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EventCategoryEditComponent implements OnInit {

  loading = {
    init: false,
    save: false,
  };

  subscriber = {
    init: null,
    save: null,
  };

  form: FormGroup;
  color = null;
  eventCategoryId = null;
  error = null;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private dateService: DateService,
    private ref: ChangeDetectorRef,
    private translateService: TranslateService,
  ) { }

  ngOnInit(): void {
    this.initForm();
    this.getParams();
  }

  initForm() {
    this.form = new FormGroup({
      event_category_name: new FormControl(null, Validators.required),
      rgb_hex: new FormControl(null, null),
    });
  }

  getParams(): void {
    this.route.params
      .subscribe(params => {
        this.eventCategoryId = params.event_category_id;
        this.getEventCategoryDetail(this.eventCategoryId);
      });
  }

  getEventCategoryDetail(eventCategoryId): void {
    if (this.subscriber.init) {
      this.subscriber.init.unsubscribe();
    }

    this.loading.init = true;
    this.subscriber.init =
      this
        .dateService
        .getEventCategoryDetail(eventCategoryId)
        .subscribe(response => {
          if (response.status) {
            const data = response.data;
            if (data) {
              this.color = data.rgb_hex;
            }
            this.getFormValue(data);
          } else {
            this.error = response.message;
            this.toastr.danger(this.error);
          }
          this.loading.init = false;
          this.ref.detectChanges();
        }, error => {
          this.loading.init = false;
          this.error = code.error.internal_server_error;
          this.toastr.danger(this.error);
        });
  }

  getFormValue(data) {
    this.form.patchValue({
      event_category_name: data.event_category_name,
      rgb_hex: data.rgb_hex,
    });
  }

  onClickCancel() {
    this.router.navigate(['../../'], {relativeTo: this.route});
  }

  onClickSave($event) {
    if ($event) {
      if (this.form.invalid) {
        return;
      }

      if (this.subscriber.save) {
        this.subscriber.save.unsubscribe();
      }

      this.loading.save = true;
      this.subscriber.save =
        this
          .dateService
          .updateEventCategory(this.eventCategoryId, this.form.value)
          .subscribe(response => {
            if (response.status) {
              this.translateService.get('other.event_category')
                .subscribe(text => {
                  this.toastr.success(text.edit_event_category_data_success, text.success);
                });
              this.router.navigate(['../../'], {relativeTo: this.route});
            } else {
              this.error = response.message;
              this.toastr.danger(this.error);
            }
            this.loading.save = false;
            this.ref.detectChanges();
          }, error => {
            this.loading.save = false;
            this.error = code.error.internal_server_error;
            this.toastr.danger(this.error);
          });
    }
  }

  onEventLog(change) {
    this.form.controls['rgb_hex'].setValue(change ? change : null);
  }

}
