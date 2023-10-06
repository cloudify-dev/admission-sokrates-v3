import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaymentGatewayBankVaComponent } from './payment-gateway-bank-va.component';

describe('PaymentGatewayBankVaComponent', () => {
  let component: PaymentGatewayBankVaComponent;
  let fixture: ComponentFixture<PaymentGatewayBankVaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PaymentGatewayBankVaComponent ],
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PaymentGatewayBankVaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
