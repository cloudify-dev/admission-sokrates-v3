import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaymentGatewayDebitAddComponent } from './payment-gateway-debit-add.component';

describe('PaymentGatewayDebitAddComponent', () => {
  let component: PaymentGatewayDebitAddComponent;
  let fixture: ComponentFixture<PaymentGatewayDebitAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PaymentGatewayDebitAddComponent ],
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PaymentGatewayDebitAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
