import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BloodRequestForm } from './blood-request-form';

describe('BloodRequestForm', () => {
  let component: BloodRequestForm;
  let fixture: ComponentFixture<BloodRequestForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BloodRequestForm],
    }).compileComponents();

    fixture = TestBed.createComponent(BloodRequestForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
