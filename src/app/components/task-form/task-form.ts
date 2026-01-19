import { Component, OnInit } from '@angular/core';

import { TaskModel } from '../../models/task-model'; 
import { TaskService } from '../../services/task-service';
import { FormsModule } from '@angular/forms';

import { Router } from '@angular/router';


@Component({
  selector: 'app-task-form',
  standalone: false,
  templateUrl: './task-form.html',
  styleUrl: './task-form.css',
})
export class TaskForm {

  // Opciones del select (antes skills)
  priorities = ['alta', 'media', 'baja'];

  // Modelo del formulario (antes model)
  task = {
    title: '',
    description: '',
    priority: 'media',
    completed: false
  };

  submitted = false;

  constructor(
    private taskService: TaskService,
    private router: Router
  ) {}

  onSubmit(): void {
    this.submitted = true;

    if (!this.task.title || this.task.title.length < 3) {
      return;
    }

    this.taskService.PostTask(this.task).subscribe(() => {
      this.router.navigate(['/tasks']);
    });
  }
}
