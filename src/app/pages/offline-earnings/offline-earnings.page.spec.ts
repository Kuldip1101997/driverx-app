import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OfflineEarningsPage } from './offline-earnings.page';

describe('OfflineEarningsPage', () => {
  let component: OfflineEarningsPage;
  let fixture: ComponentFixture<OfflineEarningsPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(OfflineEarningsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
