import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ProductsService {
  
  products = ["toshiba", "nokia" , "samsung","lg","plc"];


  returnProducts() {
    return this.products;
  }

}
