// NestJS imports
import { 
    Body, 
    Controller, 
    Delete, 
    Get, 
    Param, 
    Patch, 
    Post, 
    Query, 
    UseGuards, 
    NotFoundException 
} from "@nestjs/common";



// Infrastructure imports
import { TaskRepository } from "../../infrastructure/postgres-db/repositories/TaskRepository";
import { JwtAuthGuard } from "../../infrastructure/auth/guards/jwt-auth.guard";
import { GetUser } from "../../infrastructure/auth/decorators/get-user.decorator";

// Application imports
import { CreateTaskHandler } from "../../application/tasks/handlers/create-task.handler";
import { UpdateTaskHandler } from "../../application/tasks/handlers/update-task.handler";
import { DeleteTaskHandler } from "../../application/tasks/handlers/delete-task.handler";
import { CreateTaskCommand } from "../../application/tasks/commands/create-task.command";
import { UpdateTaskCommand } from "../../application/tasks/commands/update-task.command";
import { DeleteTaskCommand } from "../../application/tasks/commands/delete-task.command";

// Presentation imports
import { CreateTaskDto } from "../dtos/tasks/create-task.dto";
import { TaskQueryDto } from "../dtos/tasks/task-query.dto";
import { UpdateTaskDto } from "../dtos/tasks/update-task.dto";
import { User } from "src/domain/users/DomainUser";


@Controller('tasks')
@UseGuards(JwtAuthGuard)
export class TaskController {
    constructor(
        private readonly taskRepository: TaskRepository,
        private readonly createHandler: CreateTaskHandler,
        private readonly updateHandler: UpdateTaskHandler,
        private readonly deleteHandler: DeleteTaskHandler
    ) {}

    @Post()
    async createTask(
        @Body() createTaskDto: CreateTaskDto,
        @GetUser() user: User
    ) {
        const command = new CreateTaskCommand(
            createTaskDto.title,
            createTaskDto.description,
            createTaskDto.status,
            user.id
        );
        return this.createHandler.execute(command);
    }

    @Get()
    async findAll(@Query() queryDto: TaskQueryDto) {
        const { page = 1, limit = 10, ...filters } = queryDto;
        const skip = (page - 1) * limit;

        const [tasks, total] = await this.taskRepository.findAllWithFilters({
            ...filters,
            skip,
            limit
        });

        return {
            data: tasks,
            meta: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit)
            }
        };
    }

    @Get('my-tasks')
    async getMyTasks(
        @GetUser() user: User,
        @Query() queryDto: TaskQueryDto
    ) {
        const { page = 1, limit = 10, ...filters } = queryDto;
        const skip = (page - 1) * limit;

        const [tasks, total] = await this.taskRepository.findAllWithFilters({
            ...filters,
            userId: user.id,
            skip,
            limit
        });

        return {
            data: tasks,
            meta: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit)
            }
        };
    }

    @Get(':id')
    async findById(@Param('id') id: string) {
        const task = await this.taskRepository.findById(Number(id));
        if (!task) {
            throw new NotFoundException('Tarea no encontrada');
        }
        return task;
    }

    @Patch(':id')
    async updateTask(
        @Param('id') id: string,
        @Body() updateTaskDto: UpdateTaskDto,
        @GetUser() user: User
    ) {
        const command = new UpdateTaskCommand(
            Number(id),
            updateTaskDto.title,
            updateTaskDto.description,
            updateTaskDto.status,
            user.id
        );
        return this.updateHandler.execute(command);
    }

    @Delete(':id')
    async deleteTask(
        @Param('id') id: string,
        @GetUser() user: User
    ) {
        const command = new DeleteTaskCommand(Number(id), user.id);
        return this.deleteHandler.execute(command);
    }
}
