import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormHandeling2 } from './form-handeling2';

describe('FormHandeling2', () => {
  let component: FormHandeling2;
  let fixture: ComponentFixture<FormHandeling2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormHandeling2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormHandeling2);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
