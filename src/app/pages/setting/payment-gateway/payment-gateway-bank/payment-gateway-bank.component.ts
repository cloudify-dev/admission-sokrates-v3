import { Component, OnInit, ChangeDetectorRef, ChangeDetectionStrategy } from '@angular/core';
import {FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbToastrService } from '@nebular/theme';

import { PaymentGatewayService } from '../../../../@core/api/payment-gateway.service';

@Component({
  selector: 'skr-payment-gateway-bank',
  templateUrl: './payment-gateway-bank.component.html',
  styleUrls: ['./payment-gateway-bank.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaymentGatewayBankComponent implements OnInit {

  error = null;
  code_bank: string;
  bank_name: string;

  activeTabId = null;
  activeTab = {
    '1': false,
    '2': false,
    '3': false,
    '4': false,
    '5': false,
  };


  loading = {
    integrations: false,
  };

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
    private paymentGatewayService: PaymentGatewayService,
  ) {
  }

  ngOnInit(): void {
    this.route.params.subscribe( params => {
      this.code_bank = params['code'];
    });
    this.getIntegrations();
  }

  getIntegrations(): void {
    this.loading.integrations = true;

    this.paymentGatewayService
      .integrations()
      .subscribe(res => {
        if (res.status) {
          this.bank_name = res.data.find(i => i.code === this.code_bank).name;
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

  setActiveTab(tabId) {
    for (const tabId_ of Object.keys(this.activeTab)) {

      this.activeTab[tabId_] = tabId === tabId_;
    }
    this.activeTabId = tabId;
  }

  onChangeTab(event) {
    this.activeTabId = event.tabId;

    // this.localStorageService
    //   .setItem('school-master-tab-active', event.tabId);
  }

  cancel() {
    this.router.navigate(['.'], {relativeTo: this.route.parent});
  }

}

