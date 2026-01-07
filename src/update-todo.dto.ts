import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class UpdateTodoDto {
  @ApiProperty({ description: 'The new title of the todo', example: 'Buy organic groceries' })
  @IsString()
  @IsNotEmpty()
  title: string;
}