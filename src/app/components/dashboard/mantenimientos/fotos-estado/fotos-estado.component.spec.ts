import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { FotosEstadoComponent } from './fotos-estado.component';

describe('FotosEstadoComponent', () => {
  let component: FotosEstadoComponent;
  let fixture: ComponentFixture<FotosEstadoComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ FotosEstadoComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FotosEstadoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
