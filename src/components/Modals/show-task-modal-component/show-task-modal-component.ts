import { Component, output } from '@angular/core';
import { KanbanService } from '../../../services/kanban-service/kanban-service';
import { Subtask } from '../../../interfaces/Subtask';
import { Column } from '../../../interfaces/Column';
import { Board } from '../../../interfaces/Board';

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
  selectedColumn: Column | undefined;

   close = output<void>();

    closeModal() {
    this.close.emit();
  }

  constructor(private kanbanService: KanbanService){

    this.kanbanService.boardId$.subscribe(id => {
      this.selectedBoardId = id;
      this.selectedBoard = this.kanbanService.selectBoard(id);
      this.getSubtask();
    });
}

getSubtask(){
   
    this.selectedColumn = this.selectedBoard?.columns.find(
      column => column.id === this.kanbanService.selectedColumnId
    );
    
    const selectedTask = this.selectedColumn?.tasks.find(
      task => task.id === this.kanbanService.selectedTaskId
    );
    this.Subtasks = selectedTask?.subtasks ?? [];
  }

  
}
