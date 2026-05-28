import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SecureVirtual } from './secure-virtual';

describe('SecureVirtual', () => {
  let component: SecureVirtual;
  let fixture: ComponentFixture<SecureVirtual>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SecureVirtual]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SecureVirtual);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
