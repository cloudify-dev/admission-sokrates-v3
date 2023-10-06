import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaymentGatewayVaAddComponent } from './payment-gateway-va-add.component';

describe('PaymentGatewayVaAddComponent', () => {
  let component: PaymentGatewayVaAddComponent;
  let fixture: ComponentFixture<PaymentGatewayVaAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PaymentGatewayVaAddComponent ],
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PaymentGatewayVaAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
