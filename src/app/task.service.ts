import { Injectable, linkedSignal } from '@angular/core';
import { HttpClient, httpResource } from '@angular/common/http';
import { Task } from './task.model';

const API = 'http://localhost:3000/tasks';

@Injectable({ providedIn: 'root' })
export class TaskService {
  // httpResource() turns the GET into a signal-backed value with
  // .value(), .isLoading(), .error() and .hasValue() built in.
  tasksResource = httpResource<Task[]>(() => API);

  // linkedSignal() resets itself from tasksResource whenever the
  // resource refetches, but stays independently writable in between —
  // which is how we get optimistic checkbox toggles without waiting
  // on a round trip.
  tasks = linkedSignal<Task[]>(() => this.tasksResource.value() ?? []);

  constructor(private http: HttpClient) {}

  addTask(title: string): void {
    this.http
      .post<Task>(API, { title, completed: false })
      .subscribe(() => this.tasksResource.reload());
  }

  toggleTask(task: Task): void {
    // Optimistic local update via the linked signal.
    this.tasks.update((tasks) =>
      tasks.map((t) => (t.id === task.id ? { ...t, completed: !t.completed } : t)),
    );

    this.http
      .patch<Task>(`${API}/${task.id}`, { completed: !task.completed })
      .subscribe({
        error: () => this.tasksResource.reload(), // roll back by refetching on failure
      });
  }
}
