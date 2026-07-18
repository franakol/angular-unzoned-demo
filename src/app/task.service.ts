import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Task } from './task.model';

const API = 'http://localhost:3000/tasks';

@Injectable({ providedIn: 'root' })
export class TaskService {
  // A signal Angular can watch. Read it by calling it — tasks() — and
  // only the work that actually depends on it re-runs when it changes.
  tasks = signal<Task[]>([]);
  loading = signal(true);

  constructor(private http: HttpClient) {
    this.refresh();
  }

  refresh(): void {
    this.loading.set(true);
    this.http.get<Task[]>(API).subscribe({
      next: (tasks) => {
        this.tasks.set(tasks);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }

  addTask(title: string): void {
    this.http.post<Task>(API, { title, completed: false }).subscribe(() => this.refresh());
  }

  toggleTask(task: Task): void {
    this.http
      .patch<Task>(`${API}/${task.id}`, { completed: !task.completed })
      .subscribe(() => this.refresh());
  }
}
