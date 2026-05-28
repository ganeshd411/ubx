import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Paymentenquery } from './paymentenquery';

describe('Paymentenquery', () => {
  let component: Paymentenquery;
  let fixture: ComponentFixture<Paymentenquery>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Paymentenquery]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Paymentenquery);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
