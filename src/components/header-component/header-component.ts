import { Component, input, OnInit, output } from '@angular/core';
import { KanbanService } from '../../services/kanban-service/kanban-service';
import { AddTaskModalComponent } from '../Modals/add-task-modal-component/add-task-modal-component';
import { ModalConfig } from '../../interfaces/ModalConfig';
import { Board } from '../../interfaces/Board';

@Component({
  selector: 'header-component',
  imports: [],
  templateUrl: './header-component.html',
  styleUrl: './header-component.css',
})
export class HeaderComponent  implements OnInit{

  isAddTaskModalOpen = input(false);
  openAddTask = output<void>();
  toggleSidebar = output<void>();
  boardName: string = "";
  isDisabled = false;
  selectedBoard: Board | undefined;

  constructor(public kanbanService: KanbanService){}

  ngOnInit() {
    this.kanbanService.boardId$.subscribe(id => {
      this.selectedBoard = this.kanbanService.selectBoard(id);
    });
  }

  getBoardName(){
    this.boardName = this.kanbanService.getBoardName() ?? "";
    return this.boardName;
  }

  openModal(config: ModalConfig) {
    this.openAddTask.emit();
  }

}

