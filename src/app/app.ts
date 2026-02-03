import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App { 
  display: string = '';
  expression: string = '';

  pressNumber(num: string) {
    this.display += num;
    this.expression += num;
  }

  pressOperator(op: string) {
  if (this.expression === '' || /[+\-*/] $/.test(this.expression)) return;
    this.display = '';
    this.expression += ' ' + op + ' ';
  }

  calculate() {
    try {
      const result = eval(this.expression); // 👈 MAGIC LINE
      this.display = result.toString();
      this.expression = this.display;
    } catch {
      this.display = 'Error';
    }
  }

  clear() {
    this.display = '';
    this.expression = '';
  }
}
