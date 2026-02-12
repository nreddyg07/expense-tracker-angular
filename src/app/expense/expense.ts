import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Expense{
  title: string;
  amt: number;
  category: string;
  date: string;
}

interface ErrorMessage{
  title: string;
  amt: string;
  category: string;
  date: string;
}

@Component({
  selector: 'app-expense',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './expense.html',
  styleUrl: './expense.css',
})

export class ExpenseComponent implements OnInit{
  expenses: Expense[]=[];

  newExpense: Expense={
    title: '',
    amt: 0,
    category: '',
    date: ''
  };

  errors: ErrorMessage={
    title: '',
    amt: '',
    category: '',
    date: ''
  };

  editingIndex: number | null=null;
  selectedCategory: string='';

  ngOnInit(){
    const data = localStorage.getItem('expenses');
    if(data) this.expenses=JSON.parse(data);
  }

  validate(): boolean{
    let valid=true;
    this.errors={ title: '', amt: '', category: '', date: ''};
    if(!this.newExpense.title.trim()){
      this.errors.title="Title is required";
      valid=false;
    }

    if(this.newExpense.amt <= 0){
      this.errors.amt="Enter valid amount";
      valid=false;
    }

    if(!this.newExpense.category){
      this.errors.category="Select category";
      valid=false;
    }

    if(!this.newExpense.date){
      this.errors.date="Select date";
      valid=false;
    }
    return valid;
  }

  addExpense(){
    if(!this.validate()) return;
    if(this.editingIndex !== null ){
      this.expenses[this.editingIndex]={...this.newExpense};
      this.editingIndex=null;
    }else{
      this.expenses.push({...this.newExpense});
    }
    this.saveToLocalStorage();
    this.resetForm();
  }

  editExpense(index: number){
    this.newExpense={...this.expenses[index]};
    this.editingIndex=index;
  }
  
  deleteExpense(index:number){
    this.expenses.splice(index,1);
    this.saveToLocalStorage();
  }

  resetForm(){
    this.newExpense={ title: '', amt: 0, category: '', date: ''};
  }

  getFilteredExpense(){
    if(!this.selectedCategory) return this.expenses;
    return this.expenses.filter(e => e.category === this.selectedCategory);
  }

  getTotal(): number {
    return this.getFilteredExpense().reduce((sum, e) => sum+e.amt,0);
  }

  saveToLocalStorage(){
    localStorage.setItem('expenses', JSON.stringify(this.expenses));
  }
}

