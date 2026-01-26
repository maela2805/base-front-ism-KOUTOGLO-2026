import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListDrvComponent } from './list-drv.component';

describe('ListDrvComponent', () => {
  let component: ListDrvComponent;
  let fixture: ComponentFixture<ListDrvComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListDrvComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListDrvComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
