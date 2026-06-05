import { Injectable } from '@angular/core';
import { Lista } from '../models/lista.model';
import { AlertController, ToastController } from '@ionic/angular';

@Injectable({
  providedIn: 'root',
})
export class ListaService {
  public listas: Lista[] = [];
  constructor(
    public alertController: AlertController,
    public toastController: ToastController,
  ) {
    this.cargarStorage();
  }

  crearLista(nombreLista: string) {
    let ObjetoLista = new Lista(nombreLista);
    this.listas.push(ObjetoLista); //ingresamos en el array de listas el objeto con los datos creados
    this.guardarStorage();

    return ObjetoLista.titulo;
  }

  guardarStorage() {
    let stringListas: string = JSON.stringify(this.listas);
    localStorage.setItem('listas', stringListas);
  }

  cargarStorage() {
    const listaStorage = localStorage.getItem('listas');

    if (listaStorage === null) {
      return (this.listas = []);
    } else {
      let objLista = JSON.parse(listaStorage);
      return (this.listas = objLista);
    }
  }

  eliminarLista(lista: Lista) {
    let nuevoListado = this.listas.filter(
      (listaItem) => listaItem.id !== lista.id,
    );

    this.listas = nuevoListado;
    this.guardarStorage();
  }

  editarLista(lista: Lista) {
    let listaEditar = this.listas.find((listaItem) => listaItem.id == lista.id); //Guardamos todas las listas menos la lista a

    if (listaEditar) {
      listaEditar.titulo = lista.titulo;
    }

    this.guardarStorage();
  }

  validarInput(input: any): boolean {
    if (input && input.titulo) {
      return true;
    }

    this.presentToast('Debe ingresar un valor');
    return false;
  }

  async presentToast(mensaje: string) {
    const toast = await this.toastController.create({
      message: mensaje,
      duration: 2000,
    });

    await toast.present();
  }

  obtenerLista(idLista: string | number) {
    const id = Number(idLista);
    let lista = this.listas.find((itemLista) => itemLista.id == id);
    return lista;
  }
}
