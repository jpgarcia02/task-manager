import { IsNotEmpty, IsString, IsEnum, IsOptional } from 'class-validator';
import { TaskStatus } from '../../../domain/tasks/DomainTask';

export class CreateTaskDto {
  @IsNotEmpty()
  @IsString()
  title: string;

  @IsNotEmpty()
  @IsString()
  description: string;

  @IsOptional()
  @IsEnum(TaskStatus)
  status?: TaskStatus = TaskStatus.PENDING;
}
