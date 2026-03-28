import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  todos: string[] = [];
  todoText: string = '';

  addTodos() {
    this.todos.push(this.todoText);
    this.todoText = '';
  }

  getTodos() {
    return this.todos;
  }

  deleteTodos(index: number) {
    this.todos.splice(index, 1);
  }

  clearAll() {
    this.todos = [];
  }
}
