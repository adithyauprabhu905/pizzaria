import { Component, OnInit } from '@angular/core';

import { PizzaService } from 'src/app/services/pizza.service';

import { CartService } from 'src/app/services/cart.service';



@Component({
  selector: 'app-order-pizza',
  templateUrl: './order-pizza.component.html',
  styleUrls: ['./order-pizza.component.css']
})

export class OrderPizzaComponent implements OnInit {

  pizzas: any[] = [];

  filteredPizzas: any[] = [];



  constructor(

    private pizzaService: PizzaService,

    private cartService: CartService

  ) { }



  ngOnInit(): void {

    this.loadPizzas();

  }



  loadPizzas() {

    this.pizzaService.getPizzas()

    .subscribe((data: any) => {

      this.pizzas = data;

      this.filteredPizzas = data;

    });

  }



  filterPizza(type: string) {

    if (type == "all") {

      this.filteredPizzas = this.pizzas;

    }

    else {

      this.filteredPizzas = this.pizzas.filter(

        pizza => pizza.type == type

      );

    }

  }



  addToCart(pizza: any) {

    const cartItem = {

      pizzaId: pizza.id,

      pizzaName: pizza.name,

      image: pizza.image,

      type: pizza.type,

      basePrice: pizza.price,

      quantity: 1,

      selectedIngredients: [],

      extraPrice: 0,

      totalPrice: pizza.price

    };



    this.cartService.addToCart(cartItem)

    .subscribe(() => {

      alert("Pizza Added To Cart");

    });

  }

}
