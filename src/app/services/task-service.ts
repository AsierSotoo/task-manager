import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TaskModel } from '../models/task-model';


@Injectable({
  providedIn: 'root',
})
export class TaskService {
  
  private apiurl = "https://jsonplaceholder.typicode.com/todos";

  constructor(private http: HttpClient) {}

  //Ver
  GetTask (): Observable<TaskModel[]> {
    return this.http.get<TaskModel[]>(this.apiurl)
  }

  //Ver Detallado
  GetTaskById (id:number): Observable<TaskModel> {
    return this.http.get<TaskModel>('$(this.apiurl)/${id}')
  }

  //POST
  PostTask (TaskModel : TaskModel): Observable<TaskModel> {
    return this.http.post<TaskModel>(this.apiurl, TaskModel)
  }

  //PUT
  PutTask (id:number , TaskModel : TaskModel): Observable<TaskModel> {
    return  this.http.put<TaskModel>('$(this.apiurl)/${id}', TaskModel)
  }

  //DELETE
  DeleteTask (id:number): Observable<TaskModel> {
    return this.http.delete<TaskModel>('$(this.apiurl)/${id}')
  }
    
}
