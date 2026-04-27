import { Component, OnInit } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonToggle, IonBackButton, IonButtons, IonItem, IonLabel } from '@ionic/angular/standalone';

@Component({
  selector: 'app-configuracion',
  templateUrl: './configuracion.page.html',
  styleUrls: ['./configuracion.page.scss'],
  standalone: true,
  imports: [IonLabel, IonItem, IonButtons, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonToggle, IonBackButton]
})
export class ConfiguracionPage implements OnInit {
borradoHabilitadoBool: boolean = false
  constructor() { }

  async ngOnInit() {
    //CONSULTO CON GET SI EXISTE VALUE DENTRO DE KEY(AL INICIO NINGUNA EXISTE OSEA ES == NULL)
    const {value} = await Preferences.get({ key: 'habilitarBorrado'}) 
    //PRIMERA EJECUCION SERÁ NULL Y SE CREA EL JSON CON VALUE POR DEFECTO (FALSE)
    if (value === null){
      await Preferences.set({
      key: 'habilitarBorrado',
      value: JSON.stringify(this.borradoHabilitadoBool)
    });
    //SI YA ESTÁ CREADA
    }else{
      //SI ESTÁ CREADA COMPARO ASIGNO AL BOOL EL RESULTADO DE LA COMPARACION DEL VALOR CON TRUE
      //DE ESA FORMA SI EL VALOR ES FALSE, LA CONSULTA (value ==='true') TAMBIEN LO SERÁ
      //TAMBIEN SI LA VALUE ES TRUE LA CONSULTA SERÁ TRUE
      this.borradoHabilitadoBool = (value ==='true')
    }
  }
  async setBorradoHabilitado(){
    await Preferences.set({
        key: 'habilitarBorrado',
        value: JSON.stringify(this.borradoHabilitadoBool)
      })
  }
}
