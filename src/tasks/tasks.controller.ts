import { Controller, Get, Post, Delete, Body, Param, UseGuards, Req, ForbiddenException, NotFoundException, ParseIntPipe } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateTaskDto } from './dto/create-task.dto';

@Controller('tasks')
@UseGuards(JwtAuthGuard)
export class TasksController {
  constructor(private tasksService: TasksService) {}

  @Get()
  async getTasks(@Req() req: any) {
    const userId = req.user.id;
    return this.tasksService.findAllForUser(userId);
  }

  @Post()
  async createTask(@Req() req: any, @Body() createTaskDto: CreateTaskDto) {
    const userId = req.user.id;
    return this.tasksService.create(userId, createTaskDto.title, createTaskDto.description);
  }

  @Delete(':id')
  async deleteTask(@Req() req: any, @Param('id', ParseIntPipe) id: number) {
    const userId = req.user.id;
    const task = await this.tasksService.findById(id);
    if (!task) {
      throw new NotFoundException('Task not found');
    }
    if (task.userId !== userId) {
      throw new ForbiddenException('You do not have permission to delete this task');
    }
    await this.tasksService.delete(id);
    return { message: 'Task deleted successfully' };
  }
}
