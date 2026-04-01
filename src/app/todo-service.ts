import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  todos: string[] = [];
  todoText: string = '';

  addTodos(todo: string): void {
    if (todo.trim()) {
      this.todos.push(todo.trim());
    }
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

  editTodos(index: number, newTodo: string) {
    if (newTodo.trim()) {
      this.todos[index] = newTodo.trim();
    }
  }
  promptEdit(index: number) {
    const newTodo = prompt('Edit your To Do:', this.todos[index]);
    if (newTodo !== null) {
      this.editTodos(index, newTodo);
    }
  }

}
