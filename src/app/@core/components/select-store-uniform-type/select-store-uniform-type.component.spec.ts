import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectStoreUniformTypeComponent } from './select-store-uniform-type.component';

describe('SelectStoreUniformTypeComponent', () => {
  let component: SelectStoreUniformTypeComponent;
  let fixture: ComponentFixture<SelectStoreUniformTypeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SelectStoreUniformTypeComponent ],
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SelectStoreUniformTypeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
