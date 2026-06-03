import { Component, OnInit } from '@angular/core';

import { Router } from '@angular/router';

import { IngredientService } from 'src/app/services/ingredient.service';

import { CartService } from 'src/app/services/cart.service';

@Component({
  selector: 'app-customize-pizza',
  templateUrl: './customize-pizza.component.html',
  styleUrls: ['./customize-pizza.component.css']
})

export class CustomizePizzaComponent implements OnInit {

  ingredients: any[] = [];

  filteredIngredients: any[] = [];

  selectedIngredients: any[] = [];

  selectedPizza: any;

  totalCost: number = 0;

  constructor(

    private ingredientService: IngredientService,

    private cartService: CartService,

    private router: Router

  ) { }

  ngOnInit(): void {

    const pizzaData = localStorage.getItem("selectedPizza");

    if (!pizzaData) {

      alert("Please select a pizza first");

      this.router.navigate(["/order-pizza"]);

      return;

    }

    this.selectedPizza = JSON.parse(pizzaData);

    this.totalCost = this.selectedPizza.price;

    this.getIngredients();

  }

  getIngredients() {

    this.ingredientService.getIngredients()

    .subscribe((data: any) => {

      this.ingredients = data;

      this.filteredIngredients = data;

    });

  }

  selectIngredient(ingredient: any) {

    const index = this.selectedIngredients.findIndex(

      (item: any) => item._id === ingredient._id

    );

    if (index > -1) {

      this.selectedIngredients.splice(index, 1);

      this.totalCost -= ingredient.price;

    }

    else {

      this.selectedIngredients.push(ingredient);

      this.totalCost += ingredient.price;

    }

  }

  buildPizza() {

    const cartItem = {

      pizzaId: this.selectedPizza._id,

      pizzaName: this.selectedPizza.name,

      image: this.selectedPizza.image,

      type: this.selectedPizza.type,

      basePrice: this.selectedPizza.price,

      quantity: 1,

      selectedIngredients: this.selectedIngredients,

      extraPrice:

      this.totalCost - this.selectedPizza.price,

      totalPrice: this.totalCost

    };

    this.cartService.addToCart(cartItem)

    .subscribe(() => {

      alert("Customized Pizza Added To Cart");

      localStorage.removeItem("selectedPizza");

      this.router.navigate(["/shopping-cart"]);

    });

  }

}
