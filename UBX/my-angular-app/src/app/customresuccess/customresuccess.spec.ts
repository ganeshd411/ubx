import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Customresuccess } from './customresuccess';

describe('Customresuccess', () => {
  let component: Customresuccess;
  let fixture: ComponentFixture<Customresuccess>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Customresuccess]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Customresuccess);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
