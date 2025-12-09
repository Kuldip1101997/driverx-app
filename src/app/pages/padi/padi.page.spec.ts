import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PadiPage } from './padi.page';

describe('PadiPage', () => {
  let component: PadiPage;
  let fixture: ComponentFixture<PadiPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PadiPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
