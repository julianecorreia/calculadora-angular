import { Component } from '@angular/core';
import {Header} from '../header/header';

type Op = '+' | '-' | '×' | '÷' | null;

@Component({
  selector: 'app-calculadora',
  templateUrl: './calculadora.html',
  imports: [
    Header
  ],
  styleUrl: './calculadora.css'
})
export class Calculadora {

  display = '0';
  private firstOperand: number | null = null;
  private operator: Op = null;
  private waitingForSecond = false;

  private resetAll() {
    this.display = '0';
    this.firstOperand = null;
    this.operator = null;
    this.waitingForSecond = false;
  }

  clear() { this.resetAll(); }

  del() {
    if (this.waitingForSecond || this.display === 'Erro') return;
    this.display = this.display.length > 1 ? this.display.slice(0, -1) : '0';
  }

  toggleSign() {
    if (this.display === '0' || this.display === 'Erro') return;
    this.display = this.display.startsWith('-') ? this.display.slice(1) : '-' + this.display;
  }

  inputDigit(d: string) {
    if (this.display === 'Erro') this.display = '0';
    if (this.waitingForSecond) {
      this.display = d;
      this.waitingForSecond = false;
    } else {
      this.display = this.display === '0' ? d : this.display + d;
    }
  }

  inputDecimal() {
    if (this.display === 'Erro') { this.display = '0'; }
    if (this.waitingForSecond) {
      this.display = '0.';
      this.waitingForSecond = false;
      return;
    }
    if (!this.display.includes('.')) this.display += '.';
  }

  handleOperator(nextOp: Exclude<Op, null>) {
    if (this.display === 'Erro') { this.resetAll(); }
    const inputValue = parseFloat(this.display);

    if (this.operator && this.waitingForSecond) {
      this.operator = nextOp; // troca operador
      return;
    }

    if (this.firstOperand === null) {
      this.firstOperand = inputValue;
    } else if (this.operator) {
      const result = this.calculate(this.firstOperand, inputValue, this.operator);
      if (result === null) {
        this.display = 'Erro';
        this.resetAll();
        return;
      }
      this.display = `${result}`;
      this.firstOperand = result;
    }

    this.waitingForSecond = true;
    this.operator = nextOp;
  }

  equals() {
    if (this.operator === null || this.waitingForSecond) return;
    const second = parseFloat(this.display);
    const result = this.calculate(this.firstOperand!, second, this.operator);
    if (result === null) {
      this.display = 'Erro';
      this.resetAll();
      return;
    }
    this.display = `${result}`;
    this.firstOperand = null;
    this.operator = null;
    this.waitingForSecond = false;
  }

  private calculate(a: number, b: number, op: Exclude<Op,null>): number | null {
    switch (op) {
      case '+': return +(a + b).toString();
      case '-': return +(a - b).toString();
      case '×': return +(a * b).toString();
      case '÷': return b === 0 ? null : +(a / b).toString();
    }
  }
}
