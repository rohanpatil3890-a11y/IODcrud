import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Itodo } from '../shared/model/todo';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

  @Input() todoArr : Array<Itodo> = [];

  @Output() emitTodoDelete : EventEmitter<string> = new EventEmitter<string>();
  @Output() emitEditNewTodo : EventEmitter<Itodo> = new EventEmitter<Itodo>();
   


  
  onRemove(id : string){

    this.emitTodoDelete.emit(id)
    

  }

  onEdit(todo : Itodo){

    this.emitEditNewTodo.emit(todo)

  }



}
