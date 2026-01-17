import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Ipost } from '../shared/model/post';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconformComponent } from '../getconform/getconform.component';

@Component({
  selector: 'app-post-list',
  templateUrl: './post-list.component.html',
  styleUrls: ['./post-list.component.scss']
})
export class PostListComponent implements OnInit {

  constructor(private _matDilog : MatDialog) { }

  ngOnInit(): void {
  }

  @Input() postArr !: Array<Ipost>;
  @Output() EmitEditObj : EventEmitter<Ipost> = new EventEmitter<Ipost>();


  onRemove(post : Ipost){
     
    let config = new MatDialogConfig();
    config.width = '400px';
    config.disableClose = true;
    config.data = `Are You Sure, you want to remove the post ${post.title} with id ${post.id}`;

    let MatDialogRes = this._matDilog.open(GetconformComponent,config);

    MatDialogRes.afterClosed().subscribe(flag =>{
      if(flag === true){
        let getIndex = this.postArr.findIndex(p => p.id  === post.id);
        this.postArr.splice(getIndex,1)
      }
    })
  }


  onEdit(post : Ipost){

    this.EmitEditObj.emit(post)
  }

}
