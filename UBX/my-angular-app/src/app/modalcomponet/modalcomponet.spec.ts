import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Modalcomponet } from './modalcomponet';

describe('Modalcomponet', () => {
  let component: Modalcomponet;
  let fixture: ComponentFixture<Modalcomponet>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Modalcomponet]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Modalcomponet);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
