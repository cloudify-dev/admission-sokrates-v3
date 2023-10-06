import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SurveyPreviewAnswerComponent } from './survey-preview-answer.component';

describe('SurveyPreviewAnswerComponent', () => {
  let component: SurveyPreviewAnswerComponent;
  let fixture: ComponentFixture<SurveyPreviewAnswerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SurveyPreviewAnswerComponent ],
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SurveyPreviewAnswerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
