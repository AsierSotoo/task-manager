import { Component,OnInit } from '@angular/core';

import { TaskModel } from '../../models/task-model';
import { TaskService } from '../../services/task-service';

@Component({
  selector: 'app-task-list',
  standalone: false,
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList implements OnInit{

  Tasks:TaskModel[] = [];

  constructor(private Taskservice: TaskService) {}

  ngOnInit(): void {
      this.Taskservice.GetTask().subscribe((response) => {
        this.Tasks = response;
      });
  
}}
