import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ProductsService } from '../products';

@Component({
  selector: 'app-products',
  imports: [CommonModule],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {


  products: string [] = [];


  constructor(private productsService: ProductsService) {
    this.products = this.productsService.returnProducts();
  }

  
  
}
