import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DashboardGestora } from './dashboard-gestora';

describe('DashboardGestora', () => {
  let component: DashboardGestora;
  let fixture: ComponentFixture<DashboardGestora>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardGestora],
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardGestora);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
