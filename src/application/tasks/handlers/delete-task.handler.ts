import { ITaskRepository } from "src/domain/tasks/ITaskRepository";
import { DeleteTaskCommand } from "../commands/delete-task.command";
import { Inject } from "@nestjs/common";

export class DeleteTaskHandler {

    constructor(
        @Inject('ITaskRepository')
        private readonly iTaskRepository: ITaskRepository
    ) {}

    async execute(command: DeleteTaskCommand): Promise<void> {
        // 1️⃣ Buscar la tarea existente
        const existingTask = await this.iTaskRepository.findById(command.id);
        if (!existingTask) {
            throw new Error(`Task with id ${command.id} not found`);
        }

        // 2️⃣ Llamar al repositorio para eliminar
        await this.iTaskRepository.delete(command.id);

        // 3️⃣ No devuelve entidad, solo confirma eliminación
        // Podrías retornar un mensaje opcional si quieres estandarizar la respuesta
    }
}
