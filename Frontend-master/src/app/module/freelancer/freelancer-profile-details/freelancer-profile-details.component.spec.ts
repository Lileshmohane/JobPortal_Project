import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { FreelancerProfileDetailsComponent } from './freelancer-profile-details.component';

describe('FreelancerProfileDetailsComponent', () => {
  let component: FreelancerProfileDetailsComponent;
  let fixture: ComponentFixture<FreelancerProfileDetailsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ FreelancerProfileDetailsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FreelancerProfileDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
