import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MisCosasFavoritas } from './mis-cosas-favoritas';

describe('MisCosasFavoritas', () => {
  let component: MisCosasFavoritas;
  let fixture: ComponentFixture<MisCosasFavoritas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MisCosasFavoritas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MisCosasFavoritas);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
