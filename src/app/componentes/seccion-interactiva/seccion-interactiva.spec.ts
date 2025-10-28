import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SeccionInteractiva } from './seccion-interactiva';

describe('SeccionInteractiva', () => {
  let component: SeccionInteractiva;
  let fixture: ComponentFixture<SeccionInteractiva>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SeccionInteractiva]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SeccionInteractiva);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
