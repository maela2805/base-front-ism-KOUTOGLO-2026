import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyRvComponent } from './my-rv.component';

describe('MyRvComponent', () => {
  let component: MyRvComponent;
  let fixture: ComponentFixture<MyRvComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyRvComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MyRvComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
