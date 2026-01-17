import { Component, OnInit } from '@angular/core';
import { Iproduct } from '../shared/model/product';
import { products } from '../shared/const/product';

@Component({
  selector: 'app-product-dashboard',
  templateUrl: './product-dashboard.component.html',
  styleUrls: ['./product-dashboard.component.scss']
})
export class ProductDashboardComponent implements OnInit {

  Patchdataform !: Iproduct
 
  constructor() { }

  ngOnInit(): void {
  }

  productArr : Array<Iproduct> = products;

  onAddNewObj(product : Iproduct){
    this.productArr.push(product)
  }

  EditObj(product : Iproduct){
    this.Patchdataform = product
  }

  onUpdate(product : Iproduct){
    let getIndex = this.productArr.findIndex(p => p.id === product.id);
    this.productArr[getIndex] = product;
  }
  


}
