import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpaceCalendarComponent } from './space-calendar-component';

describe('SpaceCalendarComponent', () => {
  let component: SpaceCalendarComponent;
  let fixture: ComponentFixture<SpaceCalendarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SpaceCalendarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SpaceCalendarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
