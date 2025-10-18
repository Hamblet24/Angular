import { effect, Injectable, signal } from '@angular/core';
import { ITask } from '../interfaces';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  tasks = signal<ITask[]>([]);

  constructor() { 
    this.tasks.set(this.loadTasksFromLocalStorage());
  }

  addTask(task: ITask) {
    this.tasks.update(tasks => [...tasks, task]);
  }

  removeTask(taskId: number) {
    this.tasks.update(tasks => tasks.filter(t => t.id !== taskId));
  }

  saveTasksToLocalStorage = effect(() => 
    localStorage.setItem('tasks', JSON.stringify(this.tasks()))
  );

  loadTasksFromLocalStorage() {
    const tasks = localStorage.getItem('tasks');
    if (tasks) {
      this.tasks.set(JSON.parse(tasks));
    }
    return [];
  }

}
