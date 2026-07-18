import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task } from './task.model';

const API = 'http://localhost:3000/tasks';

@Injectable({ providedIn: 'root' })
export class TaskService {
  constructor(private http: HttpClient) {}

  getTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(API);
  }

  addTask(title: string): Observable<Task> {
    return this.http.post<Task>(API, { title, completed: false });
  }

  toggleTask(task: Task): Observable<Task> {
    return this.http.patch<Task>(`${API}/${task.id}`, { completed: !task.completed });
  }
}
