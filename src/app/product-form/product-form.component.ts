import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Iproduct } from '../shared/model/product';
import { UUIDService } from '../servises/uuid.service';


@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit, OnChanges{

  constructor(
    private _uuid: UUIDService

  ) { }

  @ViewChild('productForm') productForm !: NgForm
  @Output() emitNewObj: EventEmitter<Iproduct> = new EventEmitter<Iproduct>()
  @Output() emitUpdateObj : EventEmitter<Iproduct> = new EventEmitter<Iproduct>()
   @Input() Patchdataform !: Iproduct

   isinEditMode : boolean = false

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes['Patchdataform']['currentValue']){
      this.isinEditMode = true;
      this.productForm.form.patchValue(changes['Patchdataform']['currentValue'])
    }
  }


  AddData() {

    if (this.productForm.valid) {
      let product: Iproduct = this.productForm.value
      product.id = this._uuid.uuid()

      this.emitNewObj.emit(product)
      this.productForm.reset()
    }

  }

  onUpdate(){
    if(this.productForm.valid){
      let UPDATE_OBJ : Iproduct = this.productForm.value
      UPDATE_OBJ.id = this.Patchdataform.id


       this.emitUpdateObj.emit(UPDATE_OBJ)
      this.productForm.reset()
    }
  }
 



}
