import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MyservicesPage } from './myservices.page';

describe('MyservicesPage', () => {
  let component: MyservicesPage;
  let fixture: ComponentFixture<MyservicesPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MyservicesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
