import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CitasAleatoriasPage } from './citas-aleatorias.page';

describe('CitasAleatoriasPage', () => {
  let component: CitasAleatoriasPage;
  let fixture: ComponentFixture<CitasAleatoriasPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(CitasAleatoriasPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
