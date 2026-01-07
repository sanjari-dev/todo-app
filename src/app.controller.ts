import { Body, Controller, Delete, Get, Param, Post, Put, Patch, Query, ParseUUIDPipe } from '@nestjs/common';
import { AppService } from './app.service';
import type { Todo } from './app.service';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { CreateTodoDto } from './create-todo.dto';
import { UpdateTodoDto } from './update-todo.dto';

@ApiTags('todos')
@Controller('todos')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @ApiOperation({ summary: 'List all todos' })
  @ApiResponse({ status: 200, description: 'Return all todos' })
  @ApiQuery({ name: 'term', required: false, type: String, description: 'Search term for todo title' })
  getTodos(@Query('term') term?: string): Todo[] {
    return this.appService.getTodos(term);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new todo' })
  @ApiResponse({ status: 201, description: 'The todo has been successfully created.' })
  createTodo(@Body() createTodoDto: CreateTodoDto): Todo {
    return this.appService.createTodo(createTodoDto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update todo title' })
  @ApiResponse({ status: 200, description: 'The todo has been successfully updated.' })
  @ApiResponse({ status: 404, description: 'Todo not found.' })
  updateTodo(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateTodoDto: UpdateTodoDto,
  ): Todo {
    return this.appService.updateTodo(id, updateTodoDto);
  }

  @Patch(':id/toggle')
  @ApiOperation({ summary: 'Toggle todo completion status' })
  @ApiResponse({ status: 200, description: 'The todo completion status has been toggled.' })
  @ApiResponse({ status: 404, description: 'Todo not found.' })
  toggleTodoCompletion(@Param('id', ParseUUIDPipe) id: string): Todo {
    return this.appService.toggleTodoCompletion(id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a todo' })
  @ApiResponse({ status: 200, description: 'The todo has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'Todo not found.' })
  deleteTodo(@Param('id', ParseUUIDPipe) id: string): void {
    return this.appService.deleteTodo(id);
  }
}