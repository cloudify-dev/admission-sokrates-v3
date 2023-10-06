import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaymentGatewayBankComponent } from './payment-gateway-bank.component';

describe('PaymentGatewayBankComponent', () => {
  let component: PaymentGatewayBankComponent;
  let fixture: ComponentFixture<PaymentGatewayBankComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PaymentGatewayBankComponent ],
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PaymentGatewayBankComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
