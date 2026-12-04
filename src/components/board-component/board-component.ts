import { Component, input, output } from '@angular/core';
import { combineLatest } from 'rxjs';
import { KanbanService } from '../../services/kanban-service/kanban-service';
import { Board } from '../../interfaces/Board';
import { ModalConfig } from '../../interfaces/ModalConfig';

@Component({
  selector: 'board-component',
  imports: [],
  templateUrl: './board-component.html',
  styleUrl: './board-component.css',
})
export class BoardComponent {

  openModalTask = output<ModalConfig>();
  isShowTaskModalOpen = input(false);

  selectedBoardId = 0;
  selectedBoard: Board | undefined;

  constructor(private kanbanService: KanbanService) {

    combineLatest([
      this.kanbanService.boards$,
      this.kanbanService.boardId$
    ]).subscribe(([boards, boardId]) => {

      this.selectedBoardId = boardId;

      this.selectedBoard = boards.find(
        board => board.id === boardId
      );

      console.log('Board actualizado:', this.selectedBoard);
    });
  }

  addNewColumn() {
    this.kanbanService.addColumn(this.selectedBoardId);
  }

  openTaskModal(config: ModalConfig) {
    this.openModalTask.emit(config);
  }
}