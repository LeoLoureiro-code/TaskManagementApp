import { Component, input, output } from '@angular/core';
import { KanbanService } from '../../../services/kanban-service/kanban-service';
import { Subtask } from '../../../interfaces/Subtask';
import { Column } from '../../../interfaces/Column';
import { Board } from '../../../interfaces/Board';
import { Task } from '../../../interfaces/Task';

@Component({
  selector: 'show-task-modal-component',
  imports: [],
  templateUrl: './show-task-modal-component.html',
  styleUrl: './show-task-modal-component.css',
})
export class ShowTaskModalComponent {


  Subtasks: Subtask[] = [];
  selectedBoard: Board | undefined;
  selectedBoardId: number = 0;
  task = input<Task | undefined>();

   close = output<void>();

     ngOnInit() {
    console.log('Tarea recibida:', this.task());
    console.log('Subtasks recibidos:', this.task()?.subtasks);
  }

  closeModal() {
    this.close.emit();
  }

  constructor(private kanbanService: KanbanService){

    this.kanbanService.boardId$.subscribe(id => {
      this.selectedBoardId = id;
      this.selectedBoard = this.kanbanService.selectBoard(id);
    });

    console.log('ShowTaskModal creado');
}


  
}
