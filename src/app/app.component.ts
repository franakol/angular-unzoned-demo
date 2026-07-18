import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TaskListComponent } from './task-list/task-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TaskListComponent],
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush, // the default in v22 anyway
})
export class AppComponent {
  title = 'Angular, Unzoned — Zoneless';
}
