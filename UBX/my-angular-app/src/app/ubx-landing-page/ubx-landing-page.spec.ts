import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UbxLandingPage } from './ubx-landing-page';

describe('UbxLandingPage', () => {
  let component: UbxLandingPage;
  let fixture: ComponentFixture<UbxLandingPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UbxLandingPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UbxLandingPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
