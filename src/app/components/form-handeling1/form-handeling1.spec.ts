import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormHandeling1 } from './form-handeling1';

describe('FormHandeling1', () => {
  let component: FormHandeling1;
  let fixture: ComponentFixture<FormHandeling1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormHandeling1]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormHandeling1);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
