import { Module } from "@nestjs/common";
import { CqrsModule } from "@nestjs/cqrs";


import { PostgresService } from "src/infrastructure/postgres-db/postgres.service";

import { CreateTaskHandler } from "src/application/tasks/handlers/create-task.handler";
import { UpdateTaskHandler } from "src/application/tasks/handlers/update-task.handler";
import { DeleteTaskHandler } from "src/application/tasks/handlers/delete-task.handler";
import { TaskRepository } from "src/infrastructure/postgres-db/repositories/TaskRepository";
import { TaskController } from "../controllers/task.controller";

@Module({
  imports: [CqrsModule], 
  controllers: [TaskController],
  providers: [
    PostgresService,           // Servicio de conexión a DB
    TaskRepository,            // Repositorio concreto
    CreateTaskHandler,
    UpdateTaskHandler,
    DeleteTaskHandler,
    {
      provide: 'ITaskRepository', // Token para inyección de la interfaz
      useClass: TaskRepository,
    },
  ],
})
export class TasksModule {}
