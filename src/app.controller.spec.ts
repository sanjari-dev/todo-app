import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CreateTodoDto } from './create-todo.dto';
import { UpdateTodoDto } from './update-todo.dto';
import { NotFoundException, BadRequestException } from '@nestjs/common';

describe('AppController', () => {
  let appController: AppController;
  let appService: AppService;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [AppService],
    }).compile();

    appController = app.get<AppController>(AppController);
    appService = app.get<AppService>(AppService);
  });

  describe('todos', () => {
    it('should return list of todos', () => {
      const todos = appController.getTodos();
      expect(todos).toBeDefined();
      expect(Array.isArray(todos)).toBeTruthy();
      expect(todos.length).toBeGreaterThan(0);
    });

    it('should filter todos by term', () => {
      const todos = appController.getTodos('milk');
      expect(todos).toBeDefined();
      expect(todos.length).toBe(1);
      expect(todos[0].title).toContain('milk');
    });

    it('should create a new todo', () => {
      const createTodoDto: CreateTodoDto = { title: 'New Task' };
      const newTodo = appController.createTodo(createTodoDto);
      expect(newTodo).toBeDefined();
      expect(newTodo.title).toBe('New Task');
      expect(newTodo.completed).toBe(false);
      expect(newTodo.id).toBeDefined();
      
      const todos = appController.getTodos();
      expect(todos).toContainEqual(newTodo);
    });

    it('should throw error when creating todo with existing title', () => {
      const createTodoDto: CreateTodoDto = { title: 'Buy milk' }; // Already exists
      expect(() => {
        appController.createTodo(createTodoDto);
      }).toThrow(BadRequestException);
    });

    it('should update todo title', () => {
      const todos = appController.getTodos();
      const todoToUpdate = todos[0];
      const updateTodoDto: UpdateTodoDto = { title: 'Updated Task' };
      const updatedTodo = appController.updateTodo(todoToUpdate.id, updateTodoDto);
      expect(updatedTodo).toBeDefined();
      expect(updatedTodo.id).toBe(todoToUpdate.id);
      expect(updatedTodo.title).toBe('Updated Task');
    });

    it('should throw error when updating non-existent todo', () => {
      const updateTodoDto: UpdateTodoDto = { title: 'Updated Task' };
      expect(() => {
        appController.updateTodo('non-existent-uuid', updateTodoDto);
      }).toThrow(NotFoundException);
    });

    it('should throw error when updating todo with existing title', () => {
      const todos = appController.getTodos();
      const firstTodo = todos[0];
      const secondTodo = todos[1];
      const updateTodoDto: UpdateTodoDto = { title: secondTodo.title }; // Exists on secondTodo
      expect(() => {
        appController.updateTodo(firstTodo.id, updateTodoDto); // Try to update firstTodo to title of secondTodo
      }).toThrow(BadRequestException);
    });

    it('should toggle todo completion', () => {
      const todo = appController.getTodos()[0];
      const initialStatus = todo.completed;
      
      const toggledTodo = appController.toggleTodoCompletion(todo.id);
      expect(toggledTodo.completed).toBe(!initialStatus);
      
      const toggledBackTodo = appController.toggleTodoCompletion(todo.id);
      expect(toggledBackTodo.completed).toBe(initialStatus);
    });

    it('should throw error when toggling non-existent todo', () => {
      expect(() => {
        appController.toggleTodoCompletion('non-existent-uuid');
      }).toThrow(NotFoundException);
    });

    it('should delete a todo', () => {
      const todos = appController.getTodos();
      const todoToDelete = todos[0];
      const initialCount = todos.length;
      appController.deleteTodo(todoToDelete.id);
      const newCount = appController.getTodos().length;
      expect(newCount).toBe(initialCount - 1);
      
      expect(() => {
        appController.updateTodo(todoToDelete.id, { title: 'Any' });
      }).toThrow(NotFoundException);
    });

    it('should throw error when deleting non-existent todo', () => {
      expect(() => {
        appController.deleteTodo('non-existent-uuid');
      }).toThrow(NotFoundException);
    });
  });
});