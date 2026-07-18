import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Task } from '../task.model';
import { TaskService } from '../task.service';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './task-list.component.html',
})
export class TaskListComponent {
  form = this.fb.group({ title: ['', Validators.required] });

  constructor(public taskService: TaskService, private fb: FormBuilder) {}

  addTask(): void {
    if (this.form.invalid) return;
    this.taskService.addTask(this.form.value.title as string);
    this.form.reset();
  }

  toggle(task: Task): void {
    this.taskService.toggleTask(task);
  }
}
