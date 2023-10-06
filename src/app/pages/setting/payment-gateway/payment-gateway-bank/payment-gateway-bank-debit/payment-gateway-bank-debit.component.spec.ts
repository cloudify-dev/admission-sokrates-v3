import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaymentGatewayBankDebitComponent } from './payment-gateway-bank-debit.component';

describe('PaymentGatewayBankDebitComponent', () => {
  let component: PaymentGatewayBankDebitComponent;
  let fixture: ComponentFixture<PaymentGatewayBankDebitComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PaymentGatewayBankDebitComponent ],
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PaymentGatewayBankDebitComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
