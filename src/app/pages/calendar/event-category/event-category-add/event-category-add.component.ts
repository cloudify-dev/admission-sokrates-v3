import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, ViewChild} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {DateService} from '../../../../@core/api/date.service';
import {code} from '../../../../@core/data/code';
import {TranslateService} from '@ngx-translate/core';

@Component({
  selector: 'skr-event-category-add',
  templateUrl: './event-category-add.component.html',
  styleUrls: ['./event-category-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EventCategoryAddComponent implements OnInit {

  loading = {
    save: false,
  };

  subscriber = {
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
  }

  initForm() {
    this.form = new FormGroup({
      event_category_name: new FormControl(null, Validators.required),
      rgb_hex: new FormControl(null, null),
    });
  }

  onClickCancel() {
    this.router.navigate(['../'], {relativeTo: this.route});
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
          .createEventCategory(this.form.value)
          .subscribe(response => {
            if (response.status) {
              this.translateService.get('other.event_category')
                .subscribe(text => {
                  this.toastr.success(text.add_event_category_data_success, text.success);
                });
              this.router.navigate(['../'], {relativeTo: this.route});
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
