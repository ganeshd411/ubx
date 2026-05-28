import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NextGeneration } from './next-generation';

describe('NextGeneration', () => {
  let component: NextGeneration;
  let fixture: ComponentFixture<NextGeneration>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NextGeneration]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NextGeneration);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
