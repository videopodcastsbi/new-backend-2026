import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './task.entity';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private tasksRepository: Repository<Task>,
  ) {}

  async findAllForUser(userId: number): Promise<Task[]> {
    return this.tasksRepository.find({
      where: { userId },
      order: { id: 'DESC' },
    });
  }

  async findById(id: number): Promise<Task | null> {
    return this.tasksRepository.findOne({ where: { id } });
  }

  async create(userId: number, title: string, description: string): Promise<Task> {
    const task = this.tasksRepository.create({
      userId,
      title,
      description,
    });
    return this.tasksRepository.save(task);
  }

  async delete(id: number): Promise<void> {
    await this.tasksRepository.delete(id);
  }
}
