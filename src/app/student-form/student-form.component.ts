import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Istudent } from '../shared/model/student';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit, OnChanges {

  constructor() { }

  @ViewChild('studentForm') studentForm !: NgForm;

  @Output() EmitNewStudentObj: EventEmitter<Istudent> = new EventEmitter<Istudent>();
  @Output() EmitupdateObj: EventEmitter<Istudent> = new EventEmitter<Istudent>();

  @Input() EditObj !: Istudent;

  IsInEditMode: boolean = false

  EDIT_STUDENT_KEY = 'editStudentId';

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['EditObj']['currentValue']) {
      this.IsInEditMode = true;
      this.studentForm.form.patchValue(changes['EditObj']['currentValue'])
    }
  }



  onAddStudent() {

    if (this.studentForm.valid) {
      let obj: Istudent = {
        ...this.studentForm.value,
        id: Date.now().toString()
      }

      this.studentForm.reset();
      this.EmitNewStudentObj.emit(obj)
    }

  }

  onupdateObj() {
    if (this.studentForm.valid) {

      const editId = localStorage.getItem(this.EDIT_STUDENT_KEY);
      if (!editId) return;

      const UPDATE_OBJ: Istudent = {
        ...this.studentForm.value,
        id: editId
      };

      this.EmitupdateObj.emit(UPDATE_OBJ);

      this.studentForm.reset();
      this.IsInEditMode = false;
      localStorage.removeItem(this.EDIT_STUDENT_KEY);
    }
  }



}
