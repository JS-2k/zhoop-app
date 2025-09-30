import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServiceProfile } from './service-profile';

describe('ServiceProfile', () => {
  let component: ServiceProfile;
  let fixture: ComponentFixture<ServiceProfile>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServiceProfile]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ServiceProfile);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
