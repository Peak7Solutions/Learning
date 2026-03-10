import { Component,  inject,  Input } from '@angular/core';
// import { TaskComponent } from './task/task.component';
// import { NewTaskComponent } from "./new-task/new-task.component";
import { NewTaskData } from './task/task.model';
import { TaskService } from './tasks.service';

@Component({
    selector: 'app-tasks', 
    // standalone: true,
    templateUrl: './tasks.component.html',
    styleUrl: './tasks.component.css',
    // imports: [TaskComponent, NewTaskComponent]
})

export class TasksComponent {
    @Input() name?:string;
    @Input({required: true}) userId!: string;

    isAddingTask: boolean = false;
    private tasksService = inject(TaskService);
    
   get selectedUserTasks() {
        return this.tasksService.getUserTasks(this.userId);
    }

    onCloseAddTask() {
        this.isAddingTask = false;
    }

    onStartAddTask() {
        this.isAddingTask = true;
    }

    onAddTask(newTask: NewTaskData) {
        
        this.isAddingTask = false;
    }
}