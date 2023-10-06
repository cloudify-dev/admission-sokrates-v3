import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaymentGatewayDebitEditComponent } from './payment-gateway-debit-edit.component';

describe('PaymentGatewayDebitEditComponent', () => {
  let component: PaymentGatewayDebitEditComponent;
  let fixture: ComponentFixture<PaymentGatewayDebitEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PaymentGatewayDebitEditComponent ],
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PaymentGatewayDebitEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
