import {BadRequestException, Injectable, NotFoundException} from '@nestjs/common';
import {CreateTodoDto} from './create-todo.dto';
import {UpdateTodoDto} from './update-todo.dto';
import {v4 as uuidv4} from 'uuid';

export interface Todo {
  id: string;
  title: string;
  completed: boolean;
}

@Injectable()
export class AppService {
  private todos: Todo[] = [
    {id: uuidv4(), title: 'Buy milk', completed: false},
    {id: uuidv4(), title: 'Walk the dog', completed: true},
  ];

  getTodos(term?: string): Todo[] {
    if (term) {
      return this.todos.filter(todo =>
        todo.title.toLowerCase().includes(term.toLowerCase())
      );
    }
    return this.todos;
  }

  createTodo(createTodoDto: CreateTodoDto): Todo {
    const existingTodo = this.todos.find(t => t.title.toLowerCase() === createTodoDto.title.toLowerCase());
    if (existingTodo) {
      throw new BadRequestException(`Todo with title "${createTodoDto.title}" already exists`);
    }

    const newTodo: Todo = {
      id: uuidv4(),
      title: createTodoDto.title,
      completed: false,
    };
    this.todos.push(newTodo);
    return newTodo;
  }

  updateTodo(id: string, updateTodoDto: UpdateTodoDto): Todo {
    const todo = this.todos.find(t => t.id === id);
    if (!todo) {
      throw new NotFoundException(`Todo with ID ${id} not found`);
    }

    const existingTodo = this.todos.find(t => t.title.toLowerCase() === updateTodoDto.title.toLowerCase() && t.id !== id);
    if (existingTodo) {
      throw new BadRequestException(`Todo with title "${updateTodoDto.title}" already exists`);
    }

    todo.title = updateTodoDto.title;
    return todo;
  }

  toggleTodoCompletion(id: string): Todo {
    const todo = this.todos.find(t => t.id === id);
    if (!todo) {
      throw new NotFoundException(`Todo with ID ${id} not found`);
    }
    todo.completed = !todo.completed;
    return todo;
  }

  deleteTodo(id: string): void {
    const index = this.todos.findIndex(t => t.id === id);
    if (index === -1) {
      throw new NotFoundException(`Todo with ID ${id} not found`);
    }
    this.todos.splice(index, 1);
  }
}