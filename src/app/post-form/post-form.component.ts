
import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Ipost } from '../shared/model/post';
import { UUIDService } from '../servises/uuid.service';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit , OnChanges{

  constructor(private _uuid : UUIDService) { }

  @ViewChild('postForm') postForm !: NgForm;

  @Input()  EditPostObj !: Ipost

  IsInEditMode : boolean = false

  @Output() EmitNewObj : EventEmitter<Ipost> = new EventEmitter<Ipost>()
 @Output() EmitUpdateObj : EventEmitter<Ipost> = new EventEmitter<Ipost>()
  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes['EditPostObj']['currentValue']){
       this.IsInEditMode = true;
       this.postForm.form.patchValue(changes['EditPostObj']['currentValue'])
    }
  }

  AddNewpost(){
    if(this.postForm.valid){
      let post : Ipost = this.postForm.value
       post.id = this._uuid.uuid()
       
       this.postForm.reset()
       this.EmitNewObj.emit(post);

    }

    
  }

  onUpdate(){

    if(this.postForm.valid){
      let UPDATE_OBJ : Ipost = this.postForm.value
      UPDATE_OBJ.id = this.EditPostObj.id
       console.log(UPDATE_OBJ);

       this.EmitUpdateObj.emit(UPDATE_OBJ)
       this.postForm.reset()
    }

    

  }

}
