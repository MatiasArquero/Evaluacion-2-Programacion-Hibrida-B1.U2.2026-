import {DatabaseCitas } from 'src/app/services/database-citas'
import { Component } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular/standalone';


@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet],
})
export class AppComponent {
  constructor(private dbService: DatabaseCitas) { }

  async ngOnInit() {
    await this.inicializarApp();
  }

  async inicializarApp() {
    try {
      console.log("Iniciando la DB----------------------------------");
      await this.dbService.iniciarPlugin();
      console.log("BASE DE DATOS INICIADA---------------------------");
    } catch (error) {
      console.error("ERROR AL INICIAR LA DB ---------------------------->", error);
    }
  }

  async ngOnDestroy() {
    try {
      await this.dbService.cerrarConexion();
      console.log("Conexion cerrada");
    } catch (error) {
      console.error("Error al cerrar conexion:", error);
    }
  }
}
