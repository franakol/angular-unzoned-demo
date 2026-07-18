import { Component, signal } from '@angular/core';
// NOTE: Signal Forms went stable in Angular v22 (June 2026), after this
// assistant's reliable knowledge cutoff. The import path and directive
// name below follow the talk/article's own snippets — double-check them
// against the current angular.dev docs before shipping.
import { form, required, FormField } from '@angular/forms/signals';
import { Task } from '../task.model';
import { TaskService } from '../task.service';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [FormField],
  templateUrl: './task-list.component.html',
})
export class TaskListComponent {
  taskModel = signal({ title: '' });

  // Form state — value, validity, dirty/touched — modeled as signals,
  // exposed identically whether you're looking at the whole form or a
  // single field.
  taskForm = form(this.taskModel, (path) => {
    required(path.title, { message: 'Title is required' });
  });

  constructor(public taskService: TaskService) {}

  addTask(): void {
    if (this.taskForm().invalid()) return;
    this.taskService.addTask(this.taskModel().title);
    this.taskModel.set({ title: '' });
  }

  toggle(task: Task): void {
    this.taskService.toggleTask(task);
  }
}
