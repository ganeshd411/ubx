import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrivateCloud } from './private-cloud';

describe('PrivateCloud', () => {
  let component: PrivateCloud;
  let fixture: ComponentFixture<PrivateCloud>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrivateCloud]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrivateCloud);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
