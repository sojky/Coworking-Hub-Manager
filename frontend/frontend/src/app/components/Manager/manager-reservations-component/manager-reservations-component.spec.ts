import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManagerReservationsComponent } from './manager-reservations-component';

describe('ManagerReservationsComponent', () => {
  let component: ManagerReservationsComponent;
  let fixture: ComponentFixture<ManagerReservationsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManagerReservationsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManagerReservationsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
