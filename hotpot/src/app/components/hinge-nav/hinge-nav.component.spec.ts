import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HingeNavComponent } from './hinge-nav.component';

describe('HingeNavComponent', () => {
  let component: HingeNavComponent;
  let fixture: ComponentFixture<HingeNavComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(HingeNavComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
