import {citasInterface, DatabaseCitas } from './../../services/database-citas';
import { Preferences } from '@capacitor/preferences';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonHeader, IonToolbar } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { settingsOutline, trashOutline, addCircle } from 'ionicons/icons';
import { IonTitle, IonButtons, IonButton, IonIcon, IonContent, IonCard, IonCardContent, IonFab, IonFabButton, } from "@ionic/angular/standalone";

@Component({
  selector: 'app-citas-aleatorias',
  templateUrl: './citas-aleatorias.page.html',
  styleUrls: ['./citas-aleatorias.page.scss'],
  standalone: true,
  imports: [CommonModule,IonTitle, IonButtons, IonButton, IonIcon, IonContent, IonCard, IonCardContent, IonFab, IonFabButton, IonHeader, IonToolbar]
})
export class CitasAleatoriasPage implements OnInit {
  listaCitas: citasInterface[] = [];
  citaAleatoria: citasInterface | null = null;
  borradoHabilitadoBool: boolean = false;

  constructor(private dbService: DatabaseCitas, private router: Router) {
    addIcons({ settingsOutline, trashOutline, addCircle });
  }
  async ionViewWillEnter() {
  await this.actualizar();
  const { value } = await Preferences.get({ key: 'habilitarBorrado' });
  this.borradoHabilitadoBool = (value === 'true');
  }
  async ngOnInit() {
    await this.actualizar(); //Sincronizo la lista del Gestor-Citas
  }
  async actualizar() {
    try{
    this.listaCitas = await this.dbService.obtenerCitas();
    await this.mostrarCitaAleatoria()
    }catch(error){
      console.log("ERROR------------------>", error);
      console.log(this.listaCitas)
    }
  }
  async rutaGestorCitas(){
    this.router.navigate(['/gestor-citas']);
  }
  async rutaConfiguracion(){
    this.router.navigate(['/configuracion'])
  }

  async mostrarCitaAleatoria(){
    if(this.listaCitas.length > 0 ){
      this.citaAleatoria = this.listaCitas[Math.floor(Math.random() * this.listaCitas.length)];
      console.log("Cita seleccionada:", this.citaAleatoria.citaTexto, "Autor: ",this.citaAleatoria.autor);
    }
  }
  async eliminar(cita: citasInterface) {
    if (cita.id !== undefined) {
      await this.dbService.deleteCita(cita.id); // Solo mandamos el ID
      this.citaAleatoria = null;
      await this.actualizar();
    }
  }
}
