import { Component, output } from '@angular/core';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { KanbanService } from '../../../services/kanban-service/kanban-service';

@Component({
  selector: 'add-board-modal-component',
  imports: [ReactiveFormsModule],
  templateUrl: './add-board-modal-component.html',
  styleUrl: './add-board-modal-component.css',
})
export class AddBoardModalComponent {


  constructor(private kanbanService: KanbanService) {

  }

  close = output<void>();

  closeModal() {
    this.close.emit();
  }

  boardForm = new FormGroup({
    name: new FormControl(''),
    columns: new FormArray<FormControl<string>>([])
  });

  get columns(): FormArray {
    return this.boardForm.controls.columns;
  }

  addColumn() {
    this.columns.push(new FormControl('', { nonNullable: true }));
  }

  removeColumn(index: number) {
    this.columns.removeAt(index);
  }

  addBoard() {
    const boardName = this.boardForm.controls.name.value ?? '';
    const columns = this.boardForm.controls.columns.value;
    this.kanbanService.addBoard(boardName, columns);
    this.closeModal();
  }
}
