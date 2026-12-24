import { FiguraGeometrica } from "./figura-geometrica";

export class Circulo extends FiguraGeometrica {constructor(private radio:number){
    super('Circulo');
}
    calcularPerimetro(): number {
        return 2 * Math.PI * this.radio;
    }
    
}
