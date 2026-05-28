import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Theallinone } from './theallinone';

describe('Theallinone', () => {
  let component: Theallinone;
  let fixture: ComponentFixture<Theallinone>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Theallinone]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Theallinone);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
