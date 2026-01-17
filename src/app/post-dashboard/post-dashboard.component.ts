import { Component, OnInit } from '@angular/core';
import { Ipost } from '../shared/model/post';
import { postArr } from '../shared/const/post';

@Component({
  selector: 'app-post-dashboard',
  templateUrl: './post-dashboard.component.html',
  styleUrls: ['./post-dashboard.component.scss']
})
export class PostDashboardComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

  postArr : Array<Ipost> = postArr;

  EditPostObj !: Ipost

  AddNewObj(post : Ipost){
    this.postArr.unshift(post)
    console.log(post);
    
  }


  EditObj(post : Ipost){
    this.EditPostObj = post
  }

   UpdatedObj(post : Ipost){
     
    let getIndex = this.postArr.findIndex(p => p.id === post.id);
      this.postArr[getIndex] = post
   }

}
