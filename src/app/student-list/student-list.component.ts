import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Istudent } from '../shared/model/student';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconformComponent } from '../getconform/getconform.component';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.scss']
})
export class StudentListComponent implements OnInit {

  constructor(private _matdilog : MatDialog) { }

  ngOnInit(): void {
  }

  @Input() getStudentArr!: Array<Istudent>;
  @Output() removeStudent : EventEmitter<Istudent> = new EventEmitter<Istudent>()

   @Output() emitEditNewstudent : EventEmitter<Istudent> = new EventEmitter<Istudent>();


  onRemove(student : Istudent){

    let matConfig = new MatDialogConfig();

    matConfig.width = "500px";
    matConfig.disableClose = true
    matConfig.data = `Are You Sure, you want to remove the student ${student.fname} with id ${student.id}`
    let matDilogRef = this._matdilog.open(GetconformComponent, matConfig);
    matDilogRef.afterClosed().subscribe(flag =>{

      if(flag === true){
        this.removeStudent.emit(student)
      }
    })
    
  }

  onEdit(student : Istudent){
   
    this.emitEditNewstudent.emit(student)
  }

}
