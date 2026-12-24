import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonSelect, IonSelectOption, IonCard } from '@ionic/angular';


import { CirculoComponent } from '../components/circulo/circulo.component';
import { TrianguloComponent } from '../components/triangulo/triangulo.component';


@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonCard, IonHeader, IonToolbar, IonTitle, IonContent,
    IonSelect, IonSelectOption, CirculoComponent, TrianguloComponent, FormsModule, NgIf],
})
export class HomePage {
  figura ='';
}
