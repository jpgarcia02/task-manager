import { Inject } from "@nestjs/common";
import { Task, TaskStatus } from "../../../domain/tasks/DomainTask";
import { ITaskRepository } from "../../../domain/tasks/ITaskRepository";
import { CreateTaskCommand } from "../commands/create-task.command";
import { hasSubscribers } from "diagnostics_channel";

export class CreateTaskHandler {

    constructor(
        @Inject('ITaskRepository')
        private readonly iTaskRepository: ITaskRepository
    ){}

    async execute(command: CreateTaskCommand): Promise<Task> {
        // Validar y mapear el status correctamente
        let status: TaskStatus;
        try {
            status = command.status ? TaskStatus[command.status as keyof typeof TaskStatus] : TaskStatus.PENDING;
        } catch {
            status = TaskStatus.PENDING;
        }

        // Crear la entidad de dominio
        const task = new Task(
            command.title,
            command.description,
            status,
            command.userId
        );
       
        // Guardar en el repositorio
        const createdTask = await this.iTaskRepository.create(task);

        // Devolver la tarea creada
        return createdTask;
    }
}


