import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductsService } from '../products';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

   products: string [] = [];

  constructor(private productsService: ProductsService) {
    this.products = this.productsService.returnProducts();
  }
}
