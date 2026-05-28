import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Experiencecomponent } from './experiencecomponent';

describe('Experiencecomponent', () => {
  let component: Experiencecomponent;
  let fixture: ComponentFixture<Experiencecomponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Experiencecomponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Experiencecomponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
