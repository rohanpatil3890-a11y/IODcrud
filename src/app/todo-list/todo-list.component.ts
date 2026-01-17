import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Itodo } from '../shared/model/todo';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconformComponent } from '../getconform/getconform.component';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {

  constructor(private _matDilog : MatDialog) { }

  ngOnInit(): void {
  }

  @Input() todoArr : Array<Itodo> = [];

  @Output() emitTodoDelete : EventEmitter<string> = new EventEmitter<string>();
  @Output() emitEditNewTodo : EventEmitter<Itodo> = new EventEmitter<Itodo>();
   


  
  // onRemove(id : string){

  //   this.emitTodoDelete.emit(id)
    

  // }

   onRemove(Id : string){
       
      let config = new MatDialogConfig();
      config.width = '400px';
      config.disableClose = true;
      config.data = `Are You Sure, you want to remove the todo with id ${Id}`;
  
      let MatDialogRes = this._matDilog.open(GetconformComponent,config);
  
      MatDialogRes.afterClosed().subscribe(flag =>{
        if(flag === true){
          let getIndex = this.todoArr.findIndex(p => p.id  === Id);
          this.todoArr.splice(getIndex,1)
        }
      })
    }

  onEdit(todo : Itodo){

    this.emitEditNewTodo.emit(todo)

  }



}
