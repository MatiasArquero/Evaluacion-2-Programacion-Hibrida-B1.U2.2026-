import {citasInterface, DatabaseCitas } from './../../services/database-citas';
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonIcon, IonTitle, IonToolbar,IonItem, IonLabel, IonList, IonButton, IonInput, IonCard, IonCardHeader, IonCardContent, IonCardTitle, IonListHeader, IonItemSliding, IonItemOptions, IonItemOption, IonBackButton, IonButtons, IonNote } from '@ionic/angular/standalone';
import { ListarCitasHijoComponent } from "src/app/components/listar-citas-hijo/listar-citas-hijo.component";


@Component({
  selector: 'app-gestor-citas',
  templateUrl: './gestor-citas.page.html',
  styleUrls: ['./gestor-citas.page.scss'],
  standalone: true,
  imports: [IonButtons, IonBackButton, IonListHeader, IonCardContent, IonCard, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonItem, IonList, IonButton, IonInput, ListarCitasHijoComponent]
})
export class GestorCitasPage implements OnInit {
  listaCitas:citasInterface[] = [] //LISTA QUE SE LE ENVIA AL HIJO
  citaTexto:string = "";
  autor:string = "";

  constructor(private dbService:DatabaseCitas) {
   }

  async ngOnInit() {
    await this.actualizar()
  }
  async actualizar(){
    this.listaCitas = await this.dbService.obtenerCitas()
  }
  async agregar(){
    const nuevaCita:citasInterface = {citaTexto: this.citaTexto, autor: this.autor}
    await this.dbService.addCita(nuevaCita)
    this.citaTexto = "";
    this.autor = "";
    await this.actualizar();
  }
 async eliminar(cita: citasInterface) {
  if (cita.id !== undefined) {
    await this.dbService.deleteCita(cita.id);
    await this.actualizar();
  }
}
}
