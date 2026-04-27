import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GestorCitasPage } from './gestor-citas.page';


describe('GestorCitasPage', () => {
  let component: GestorCitasPage;
  let fixture: ComponentFixture<GestorCitasPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(GestorCitasPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
