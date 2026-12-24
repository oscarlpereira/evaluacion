
import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonInput, IonButton, IonCard, IonImg } from '@ionic/angular';

import { Circulo } from '../../models/circulo';


@Component({
  selector: 'app-circulo',
  standalone: true,
  templateUrl: './circulo.component.html',
  styleUrls: ['./circulo.component.scss'],
  imports: [IonImg, IonCard, FormsModule, IonInput, IonButton, NgIf],
})
export class CirculoComponent {
  radio = 0;
  perimetro = 0;
  calcular(): void {
    const circulo = new Circulo(this.radio);
    this.perimetro = circulo.calcularPerimetro();
  }
}
