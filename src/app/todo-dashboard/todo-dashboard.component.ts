import { Component, OnInit } from '@angular/core';
import { Itodo } from '../shared/model/todo';
import { todoArr } from '../shared/const/todo';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {

  constructor(private snackbar: MatSnackBar) { }

  ngOnInit(): void {
  }

  editedTodoObj !: Itodo

  todoArr: Array<Itodo> = todoArr;


  getNewTodo(todo: Itodo) {

    this.todoArr.unshift(todo)
    this.snackbar.open(`The todo Item With id ${todo.id} is created successfully`, "Close", {
      horizontalPosition: "left",
      verticalPosition: "top",
      duration: 2000
    })

  }

  getremoveId(id: string) {
    let getIndex = this.todoArr.findIndex(p => p.id === id)
    this.todoArr.splice(getIndex, 1)

    this.snackbar.open(`The todo Item With id ${id} is removed successfully`, "Close", {
      horizontalPosition: "left",
      verticalPosition: "top",
      duration: 2000
    })
  }

  getEditTodo(todo: Itodo) {

    this.editedTodoObj = todo

  }

  getUpdateObj(todo: Itodo) {

    let getIndex = this.todoArr.findIndex(p => p.id === todo.id)

    this.todoArr[getIndex] = todo;

    this.snackbar.open(`The todo Item With id ${todo.id} is updated successfully`, "Close", {
      horizontalPosition: "left",
      verticalPosition: "top",
      duration: 2000
    })

  }



}
