import { Component, OnInit } from '@angular/core';
import { Istudent } from '../shared/model/student';
import { students } from '../shared/const/student';
import { MatSnackBar } from '@angular/material/snack-bar';


@Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashboard.component.html',
  styleUrls: ['./student-dashboard.component.scss']
})
export class StudentDashboardComponent implements OnInit {

  studentsArr: Array<Istudent> = [];
  STUDENT_KEY = 'studentsData';
  EDIT_STUDENT_KEY = 'editStudentId';

  EditObj !: Istudent

  

  constructor(private _snackbar : MatSnackBar) { }

  ngOnInit(): void {

    const storedStudents = localStorage.getItem(this.STUDENT_KEY);

  // console.log(storedStudents);

    if (storedStudents) {
  
      this.studentsArr = JSON.parse(storedStudents);
        // console.log(this.studentsArr);

    } else {
    
      this.studentsArr = students;
      
      this.saveToLocalStorage();
    }
  }


  getnewstudentobj(student: Istudent) {
    this.studentsArr.unshift(student);
    this.saveToLocalStorage();
    this._snackbar.open(`The student ${student.fname} with id ${student.id} is created successfully !!!`,"Close",{
      horizontalPosition : "left",
      verticalPosition : "top",
      duration : 2000

    })
  }

  
  saveToLocalStorage() {localStorage.setItem(this.STUDENT_KEY,JSON.stringify(this.studentsArr));}


   removestudentArr(student : Istudent){

    let getIndex = this.studentsArr.findIndex(p => p.id === student.id);
    this.studentsArr.splice(getIndex,1);
    this.saveToLocalStorage();

       this._snackbar.open(`The student ${student.fname} with id ${student.id} is removed successfully !!!`,"Close",{
      horizontalPosition : "left",
      verticalPosition : "top",
      duration : 2000

    })
   }


   emitEditStudent(student : Istudent){

     localStorage.setItem(this.EDIT_STUDENT_KEY, student.id);
      this.EditObj = student
   }

   getUpdateObj(student : Istudent) {
    
    let getIndex = this.studentsArr.findIndex(p => p.id === student.id);

    this.studentsArr[getIndex] = student;
    this.saveToLocalStorage();

     this._snackbar.open(`The student ${student.fname} with id ${student.id} is updated successfully !!!`,"Close",{
      horizontalPosition : "left",
      verticalPosition : "top",
      duration : 2000

    })

     localStorage.removeItem(this.EDIT_STUDENT_KEY);
   }

}
