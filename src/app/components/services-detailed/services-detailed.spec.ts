import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServicesDetailed } from './services-detailed';

describe('ServicesDetailed', () => {
  let component: ServicesDetailed;
  let fixture: ComponentFixture<ServicesDetailed>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServicesDetailed]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ServicesDetailed);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
