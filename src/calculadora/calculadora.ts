import { Component } from '@angular/core';

@Component({
  selector: 'app-calculadora',
  imports: [],
  templateUrl: './calculadora.html',
  styleUrl: './calculadora.css'
})
export class Calculadora {

  display = '0';

  inputDigit(d: string) {
    if (this.display === 'Erro') this.display = '0';


  }

}
