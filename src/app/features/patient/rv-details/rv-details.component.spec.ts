import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RvDetailsComponent } from './rv-details.component';

describe('RvDetailsComponent', () => {
  let component: RvDetailsComponent;
  let fixture: ComponentFixture<RvDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RvDetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RvDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
