import { Component } from '@angular/core';
import { AlertController, ToastController } from '@ionic/angular';
import { ListaService } from '../services/listaService';
import { Lista } from '../models/lista.model';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false
})
export class Tab1Page {

  constructor(

    public listaService: ListaService
  ) {}

  async AgregarLista() {
    const alerta = await this.listaService.alertController.create({
      header: 'Agregar lista',
      inputs: [
        {
          type: 'text',
          name: 'titulo',
          placeholder: 'Ingresar nombre de la lista',
        },
      ],
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel',
        },
        {
          text: 'Crear',
          handler: (data: any) => {
            const esValido:boolean = this.listaService.validarInput(data);
            if (esValido) {
              const creadaOk = this.listaService.crearLista(data.titulo);
              if (creadaOk) {
                this.listaService.presentToast('Lista creada correctamente!');
              }
            }
          }
        }
      ]
    });

    await alerta.present();
  }





}