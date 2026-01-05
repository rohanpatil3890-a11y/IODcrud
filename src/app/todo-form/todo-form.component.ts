import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Itodo } from '../shared/model/todo';


@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit, OnChanges{

  constructor()  {
    
   }

  isinEditMode : boolean = false;

  @ViewChild('todoform') todoform !: NgForm;

  @Output() emitNewTodo : EventEmitter<Itodo> = new EventEmitter<Itodo>();

  @Output() emitUpdateTodo : EventEmitter<Itodo> = new EventEmitter<Itodo>();

  @Input() patchDataEditObj!: Itodo

  ngOnInit(): void {
    
  }

  ngOnChanges(changes: SimpleChanges): void {

    if( this.patchDataEditObj){

      this.todoform.form.patchValue({
        todoItem : this.patchDataEditObj.todoItem
      });

      this.isinEditMode = true;

    }
    
    // this.todoform.form.patchValue(this.patchDataEditObj)

  }


  onAddTodo() {


    if (this.todoform.valid) {
      let todo: Itodo = {
        ...this.todoform.value,
        id: Date.now().toString()
      }

      this.todoform.reset();
      this.emitNewTodo.emit(todo);


    }

  }

  updateToto(){

   if(this.todoform.valid){
    let updateTodoObj : Itodo = {
      ...this.todoform.value,
      id : this.patchDataEditObj.id
    }

    this.emitUpdateTodo.emit(updateTodoObj);
    this.todoform.reset();
    this.isinEditMode = false;
   }

   

  }

}
