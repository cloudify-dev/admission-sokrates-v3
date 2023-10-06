import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, TemplateRef, ViewChild} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NbToastrService, NbMenuService, NbDialogService, NbDialogRef } from '@nebular/theme';
import {filter, map} from 'rxjs/operators';
import swal from 'sweetalert2';

import { PaymentGatewayService } from '../../../../@core/api/payment-gateway.service';

interface PaymentModel {
  code: string;
  name: string;
  description: string;

  logo_url: string;

  status: boolean;
  connected: boolean;

  loading?: boolean;

  company_code?: string;
  sub_company_code?: string;
}

@Component({
  selector: 'skr-payment-gateway-list',
  templateUrl: './payment-gateway-list.component.html',
  styleUrls: ['./payment-gateway-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaymentGatewayListComponent implements OnInit {
  @ViewChild('dialog', {static: true}) public modalPaymentSetting: TemplateRef<any>;

  integrations: Array<PaymentModel> = [];
  modal: NbDialogRef<any>;
  selectedIntegration: PaymentModel;
  payementGatewayDataSetting: any;

  dropDownItems = [
    {title: 'Setting', data: 0},
    {title: 'Disconnect', data: 0},
  ];

  loading = {
    integrations: true,
    integration: false,
    setting_save: false,
  };

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
    private nbMenuService: NbMenuService,
    private dialogService: NbDialogService,
    private paymentGatewayService: PaymentGatewayService,
  ) {}

  ngOnInit(): void {
    this.initContextMenu();
    this.getIntegrations();
  }

  initContextMenu(): void {
    this.nbMenuService.onItemClick()
      .pipe(
        filter(({ tag }) => tag === 'upload-setting-school-fee'),
        map(({ item: { title, data } }) => ({title, data}) ),
      )
      .subscribe(res => {
        if (res.title === 'Setting') {
          // this.integrationSetting(res.data);
          this.router.navigate([`../bank/${res.data.company_code}`], {relativeTo: this.route});
        } else {
          this.integrationConnectOrDisconnect(res.data, false);
        }
      });
  }

  setDropDownItems(val) {
    return this.dropDownItems.map(i => {
      return {
        ...i,
        data: val,
      };
    });
  }

  integrationConnectOrDisconnect(integration: PaymentModel, connected = true) {
    swal
      .fire({
        title: 'Confirmation',
        text: `Are you sure you want to ${connected ? 'connect' : 'disconnect'} "${integration.code}"?`,
        icon: 'warning',
        showCancelButton: true,
      })
      .then((result) => {
        if (!result.value) {
          return;
        }

        integration.loading = true;
        this.ref.markForCheck();

        this.paymentGatewayService
          .integrationUpdate(
            integration.code,
            {connected},
            )
          .subscribe(res => {
            if (res.status) {
              this.toastr.success(`[Payment ${integration.code}] has been connected`, 'Success');
              this.getIntegrations();
            } else {
              this.toastr.danger(`[Payment] ${res.message}`, 'Connection Error');
            }
            integration.loading = false;
            this.ref.markForCheck();
          }, err => {
            integration.loading = false;
            this.ref.markForCheck();
            this.toastr.danger('[Payment] Cannot access server endpoint!', 'Connection Error');
          });

      });
  }

  integrationSetting(integration: PaymentModel) {
    if (this.loading.integration) {
      return;
    }

    this.loading.integration = true;
    this.ref.markForCheck();

    this.selectedIntegration = integration;

      this.modal = this.dialogService
      .open(this.modalPaymentSetting, {
        context: {
          title: integration.name,
        }, dialogClass: 'model-full',
      });

    this.paymentGatewayService
      .integrationDetail(integration.code)
      .subscribe(res => {
        if (res.status) {
          this.payementGatewayDataSetting = res.data;
        } else {
          this.toastr.danger(`[Payment] ${res.message}`, 'Connection Error');
        }

        this.loading.integration = false;
        this.ref.markForCheck();
      }, err => {
        console.error(err);
        this.loading.integration = false;
        this.ref.markForCheck();
        this.toastr.danger('[Payment] Cannot access server endpoint!', 'Connection Error');
      });
  }

  getIntegrations(): void {
    this.loading.integrations = true;

    this.paymentGatewayService
      .integrations()
      .subscribe(res => {
        if (res.status) {
          this.integrations = res.data;
        } else {
          this.toastr.danger(`[Payment] ${res.message}`, 'Connection Error');
        }
        this.loading.integrations = false;
        this.ref.markForCheck();
      }, err => {
        this.loading.integrations = false;
        this.ref.markForCheck();
        this.toastr.danger('[Payment] Cannot access server endpoint!', 'Connection Error');
      });
  }


}
