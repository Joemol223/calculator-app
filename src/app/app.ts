import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  display: string = '';
  firstNumber: number | null = null;
  operator: string | null = null;

  pressNumber(num: string) {
    this.display += num;
  }

  pressOperator(op: string) {
    this.firstNumber = Number(this.display);
    this.operator = op;
    this.display = '';
  }

  calculate() {
    if (this.firstNumber === null || this.operator === null) return;

    const secondNumber = Number(this.display);
    let result = 0;

    switch (this.operator) {
      case '+': result = this.firstNumber + secondNumber; break;
      case '-': result = this.firstNumber - secondNumber; break;
      case '*': result = this.firstNumber * secondNumber; break;
      case '/': result = secondNumber !== 0 ? this.firstNumber / secondNumber : 0; break;
    }

    this.display = result.toString();
    this.firstNumber = null;
    this.operator = null;
  }

  clear() {
    this.display = '';
    this.firstNumber = null;
    this.operator = null;
  }
}
