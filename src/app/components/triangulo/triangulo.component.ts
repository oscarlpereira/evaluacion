import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonInput, IonButton, IonCard, IonImg } from '@ionic/angular';

import { TrianguloEscaleno } from '../../models/triangulo-escaleno';



@Component({
  selector: 'app-triangulo',
  standalone: true,
  templateUrl: './triangulo.component.html',
  styleUrls: ['./triangulo.component.scss'],
  imports: [IonCard, FormsModule, IonInput, IonButton, IonImg, NgIf],
})
export class TrianguloComponent {
  ladoA = 0;
  ladoB = 0;
  ladoC = 0;
  perimetro = 0;

  calcular():void {
    const triangulo = new TrianguloEscaleno(this.ladoA, this.ladoB, this.ladoC);
    this.perimetro = triangulo.calcularPerimetro();
  }
}