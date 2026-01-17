import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Iproduct } from '../shared/model/product';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconformComponent } from '../getconform/getconform.component';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent implements OnInit {

  constructor(private _matDilog : MatDialog) { }

  ngOnInit(): void {
  }

  @Input() productObj !: Array<Iproduct>
  @Output() emitEditObj : EventEmitter<Iproduct> = new EventEmitter<Iproduct>()


 onRemove(product : Iproduct){

  let config = new MatDialogConfig()

  config.disableClose = true;
  config.width = "400px";
  config.data = `Are You Sure, you want to remove the post ${product.title} with id ${product.id}`;

  let matRef = this._matDilog.open(GetconformComponent,config)

  matRef.afterClosed().subscribe(flag => {
    if(flag === true){
      let getIndex = this.productObj.findIndex(p => p.id === product.id);
       this.productObj.splice(getIndex,1)
    }
  })


 }


 onEdit(product : Iproduct){
   this.emitEditObj.emit(product)
 }


}
