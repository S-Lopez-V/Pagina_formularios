import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { GastosMantenimientoComponent } from './gastos-mantenimiento.component';

describe('GastosMantenimientoComponent', () => {
  let component: GastosMantenimientoComponent;
  let fixture: ComponentFixture<GastosMantenimientoComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ GastosMantenimientoComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GastosMantenimientoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
