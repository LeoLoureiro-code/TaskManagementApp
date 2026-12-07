import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from '../components/header-component/header-component';
import { BoardComponent } from '../components/board-component/board-component';
import { SideNavbarComponent } from '../components/side-navbar-component/side-navbar-component';
import { AddTaskModalComponent } from '../components/Modals/add-task-modal-component/add-task-modal-component';
import { ShowTaskModalComponent } from '../components/Modals/show-task-modal-component/show-task-modal-component';
import { EditTaskModalComponent } from '../components/Modals/edit-task-modal-component/edit-task-modal-component';
import { DeleteTaskModalComponent } from '../components/Modals/delete-task-modal-component/delete-task-modal-component';
import { AddBoardModalComponent } from '../components/Modals/add-board-modal-component/add-board-modal-component';
import { EditBoardModalComponent } from '../components/Modals/edit-board-modal-component/edit-board-modal-component';
import { DeleteBoardModalComponent } from '../components/Modals/delete-board-modal-component/delete-board-modal-component';
import { ModalConfig } from '../interfaces/ModalConfig';
import { Task } from '../interfaces/Task';


@Component({
  selector: 'app-root',
  imports: [HeaderComponent, BoardComponent, SideNavbarComponent, AddTaskModalComponent, ShowTaskModalComponent, EditTaskModalComponent, DeleteTaskModalComponent,
     AddBoardModalComponent, EditBoardModalComponent, DeleteBoardModalComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('TaskManagementApp');

  activeModal: ModalConfig | null = null;
  isSidebarVisible = false;
  selectedTask: Task | undefined;

  toggleSidebar() {
    this.isSidebarVisible = !this.isSidebarVisible;
    console.log('Sidebar visible:', this.isSidebarVisible);
  }

  openTaskModal(event: { config: ModalConfig; task: Task }) {
    console.log('App recibió la tarea:', event.task);

    this.selectedTask = event.task;

    console.log('Tarea guardada:', this.selectedTask);

    this.openModal(event.config);
}

  openModal(config: ModalConfig) {
     console.log('2. AppComponent recibió:', config);
    this.activeModal = config;
     console.log('3. activeModal:', this.activeModal);
  }

  closeModal() {
    this.activeModal = null;
  }
}
