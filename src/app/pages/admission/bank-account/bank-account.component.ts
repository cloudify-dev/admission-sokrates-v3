import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'skr-bank-account',
  template: `<router-outlet></router-outlet>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BankAccountComponent {}
