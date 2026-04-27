import { Component, Input, Output, EventEmitter } from '@angular/core';
import { IonItem, IonLabel, IonButton, IonIcon } from '@ionic/angular/standalone';
import { citasInterface } from './../../services/database-citas'; // Ajusta la ruta si es necesario

@Component({
  selector: 'app-listar-citas-hijo',
  templateUrl: './listar-citas-hijo.component.html',
  styleUrls: ['./listar-citas-hijo.component.scss'],
  standalone: true,
  imports: [IonLabel, IonItem, IonIcon, IonButton]
})
export class ListarCitasHijoComponent {
  // Recibe una cita individual desde el bucle for del padre
  @Input() cita!: citasInterface; 

  // Emite un evento hacia el padre cuando se solicita eliminar
  @Output() eliminarCita = new EventEmitter<citasInterface>(); 

  onBorrarClick() {
    // No eliminamos aquí directamente, le pasamos el objeto al padre
    this.eliminarCita.emit(this.cita); 
  }
}