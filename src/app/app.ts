import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ExpenseComponent } from './expense/expense';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ExpenseComponent],
  template: `<app-expense></app-expense>`
})

export class AppComponent{ }
