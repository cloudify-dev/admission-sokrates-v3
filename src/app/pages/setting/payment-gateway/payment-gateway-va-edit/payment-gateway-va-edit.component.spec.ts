import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaymentGatewayVaEditComponent } from './payment-gateway-va-edit.component';

describe('PaymentGatewayVaEditComponent', () => {
  let component: PaymentGatewayVaEditComponent;
  let fixture: ComponentFixture<PaymentGatewayVaEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PaymentGatewayVaEditComponent ],
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PaymentGatewayVaEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
