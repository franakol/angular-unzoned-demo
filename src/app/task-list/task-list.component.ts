import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Observable } from 'rxjs';
import { Task } from '../task.model';
import { TaskService } from '../task.service';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
})
export class TaskListComponent implements OnInit {
  tasks$!: Observable<Task[]>;
  loading = true;
  form: FormGroup;

  constructor(private taskService: TaskService, private fb: FormBuilder) {
    this.form = this.fb.group({
      title: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.refresh();
  }

  private refresh(): void {
    this.loading = true;
    this.tasks$ = this.taskService.getTasks();
    // No signal, no explicit "update the view" call — Zone.js patches
    // the underlying XHR/fetch and re-checks the whole component tree for us.
    this.tasks$.subscribe({
      next: () => (this.loading = false),
      error: () => (this.loading = false),
    });
  }

  trackById(index: number, task: Task): number {
    return task.id;
  }

  addTask(): void {
    if (this.form.invalid) return;
    const title = this.form.value.title as string;
    this.taskService.addTask(title).subscribe(() => {
      this.form.reset();
      this.refresh();
    });
  }

  toggle(task: Task): void {
    this.taskService.toggleTask(task).subscribe(() => this.refresh());
  }
}
