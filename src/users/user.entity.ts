import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Task } from '../tasks/task.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  username: string;

  @Column()
  password?: string; // Optional field or omitted when sending response, handled in auth

  @OneToMany(() => Task, (task) => task.user)
  tasks: Task[];
}
