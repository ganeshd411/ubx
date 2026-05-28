import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Continous } from './continous';

describe('Continous', () => {
  let component: Continous;
  let fixture: ComponentFixture<Continous>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Continous]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Continous);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
