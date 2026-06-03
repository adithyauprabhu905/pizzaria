import { Component, OnInit } from '@angular/core';

import { PizzaService } from 'src/app/services/pizza.service';

import { IngredientService } from 'src/app/services/ingredient.service';

import { CartService } from 'src/app/services/cart.service';



@Component({
  selector: 'app-customize-pizza',
  templateUrl: './customize-pizza.component.html',
  styleUrls: ['./customize-pizza.component.css']
})

export class CustomizePizzaComponent implements OnInit {

  pizzas: any[] = [];

  ingredients: any[] = [];

  selectedPizza: any;

  selectedIngredients: any[] = [];

  totalPrice: number = 0;



  constructor(

    private pizzaService: PizzaService,

    private ingredientService: IngredientService,

    private cartService: CartService

  ) { }



  ngOnInit(): void {

    this.loadPizzas();

    this.loadIngredients();

    const storedPizza = localStorage.getItem("selectedPizza");

    if (storedPizza) {

      this.selectedPizza = JSON.parse(storedPizza);

      this.totalPrice = this.selectedPizza.price;

    }

  }



  loadPizzas() {

    this.pizzaService.getPizzas()

    .subscribe((data: any) => {

      this.pizzas = data;

    });

  }



  loadIngredients() {

    this.ingredientService.getIngredients()

    .subscribe((data: any) => {

      this.ingredients = data;

    });

  }



  selectPizza(event: any) {

    const pizzaId = event.target.value;

    this.selectedPizza = this.pizzas.find(

      pizza => pizza.id == pizzaId

    );

    this.selectedIngredients = [];

    this.totalPrice = this.selectedPizza.price;

  }



  ingredientChanged(event: any, ingredient: any) {

    if (!this.selectedPizza) {

      alert("Please Select Pizza First");

      event.target.checked = false;

      return;

    }



    if (event.target.checked) {

      this.selectedIngredients.push({

        tname: ingredient.tname,

        price: ingredient.price,

        image: ingredient.image

      });

      this.totalPrice = this.totalPrice + ingredient.price;

    }

    else {

      this.selectedIngredients = this.selectedIngredients.filter(

        item => item.tname != ingredient.tname

      );

      this.totalPrice = this.totalPrice - ingredient.price;

    }

  }



  addCustomizedPizzaToCart() {

    if (!this.selectedPizza) {

      alert("Please Select Pizza First");

      return;

    }



    const extraPrice =

      this.totalPrice - this.selectedPizza.price;



    const cartItem = {

      pizzaId: this.selectedPizza.id,

      pizzaName: this.selectedPizza.name,

      image: this.selectedPizza.image,

      type: this.selectedPizza.type,

      basePrice: this.selectedPizza.price,

      quantity: 1,

      selectedIngredients: this.selectedIngredients,

      extraPrice: extraPrice,

      totalPrice: this.totalPrice

    };



    console.log(cartItem);



    this.cartService.addToCart(cartItem)

    .subscribe(() => {

      alert("Customized Pizza Added To Cart");

    });

  }

}
