import { ITaskRepository } from "src/domain/tasks/ITaskRepository";import { DeleteTaskCommand } from "../commands/delete-task.command";
import { Inject } from "@nestjs/common";
import { Task } from "src/domain/tasks/DomainTask";
import { UpdateTaskCommand } from "../commands/update-task.command";

export class UpdateTaskHandler {

    constructor(
        @Inject('ITaskRepository')
        private readonly iTaskRepository: ITaskRepository
    ) {}

    async execute(command: UpdateTaskCommand): Promise<Task | null> {

      const task = await this.iTaskRepository.findById(command.id);
    if (!task) {
      return null; // o lanzar excepción NotFound
    }

    // Validar que pertenezca al usuario si pasas userId
    if (command.userId && task.userId !== command.userId) {
      throw new Error("No autorizado para actualizar esta tarea");
    }

    // Actualizar valores opcionales
    if (command.title !== undefined) {
      task.title = command.title;
    }
    if (command.description !== undefined) {
      task.description = command.description;
    }
    if (command.status !== undefined) {
      task.status = command.status;
    }

    // Persistir cambios
    await this.iTaskRepository.update(task);

    return task;
    
}
}
