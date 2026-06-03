import { Component, OnInit } from '@angular/core';

import { Router } from '@angular/router';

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



  searchText: string = "";



  constructor(

    private pizzaService: PizzaService,

    private cartService: CartService,

    private router: Router

  ) { }



  ngOnInit(): void {

    this.getPizzas();

  }



  getPizzas() {

    this.pizzaService.getPizzas()

    .subscribe((data: any) => {



      this.pizzas = data;



      this.filteredPizzas = data;

    });

  }



  filterPizza(type: string) {



    if (type == "all") {



      this.filteredPizzas =

      this.pizzas;

    }

    else {



      this.filteredPizzas =

      this.pizzas.filter(

        pizza =>

        pizza.type == type

      );

    }

  }



  searchPizza() {



    this.filteredPizzas =

    this.pizzas.filter(

      pizza =>

      pizza.name

      .toLowerCase()

      .includes(

        this.searchText

        .toLowerCase()

      )

    );

  }



  addToCart(pizza: any) {



    const cartItem = {

      pizzaId: pizza._id,



      pizzaName: pizza.name,



      image: pizza.image,



      type: pizza.type,



      basePrice: pizza.price,



      quantity: 1,



      selectedIngredients: [],



      extraPrice: 0,



      totalPrice: pizza.price

    };



    this.cartService

    .addToCart(cartItem)

    .subscribe(() => {



      alert(

        "Pizza Added To Cart"

      );

    });

  }



  customizePizza(pizza: any) {



    sessionStorage.setItem(

      "selectedPizza",

      JSON.stringify(pizza)

    );



    this.router.navigate([

      "/customize-pizza"

    ]);

  }

}
