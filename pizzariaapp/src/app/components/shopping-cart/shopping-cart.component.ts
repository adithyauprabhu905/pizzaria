import { Component, OnInit } from '@angular/core';

import { CartService } from 'src/app/services/cart.service';



@Component({
  selector: 'app-shopping-cart',
  templateUrl: './shopping-cart.component.html',
  styleUrls: ['./shopping-cart.component.css']
})

export class ShoppingCartComponent implements OnInit {

  cartItems: any[] = [];

  grandTotal: number = 0;



  constructor(

    private cartService: CartService

  ) { }



  ngOnInit(): void {

    this.loadCart();

  }



  loadCart() {

    this.cartService.getCartItems()

    .subscribe((data: any) => {

      this.cartItems = data;

      this.calculateGrandTotal();

    });

  }



  calculateGrandTotal() {

    this.grandTotal = 0;



    this.cartItems.forEach(item => {

      this.grandTotal =

      this.grandTotal + item.totalPrice;

    });

  }



  saveCart(item: any) {

    const updatedCart = {

      pizzaId: item.pizzaId,

      pizzaName: item.pizzaName,

      image: item.image,

      type: item.type,

      basePrice: item.basePrice,

      quantity: item.quantity,

      selectedIngredients: item.selectedIngredients.map(

        (ingredient: any) => ({

          tname: ingredient.tname,

          price: ingredient.price,

          image: ingredient.image,

          quantity: ingredient.quantity

        })

      ),

      extraPrice: item.extraPrice,

      totalPrice: item.totalPrice

    };



    this.cartService.updateCart(

      item._id,

      updatedCart

    )

    .subscribe(() => {

      this.calculateGrandTotal();

    });

  }



  increaseQuantity(id: any) {

    this.cartItems.forEach(item => {

      if (item._id == id) {

        item.quantity++;

        item.totalPrice =

        item.totalPrice + item.basePrice;



        this.saveCart(item);

      }

    });

  }



  decreaseQuantity(id: any) {

    this.cartItems.forEach(item => {

      if (

        item._id == id &&

        item.quantity > 1

      ) {

        item.quantity--;

        item.totalPrice =

        item.totalPrice - item.basePrice;



        this.saveCart(item);

      }

    });

  }



  increaseIngredient(item: any, ingredient: any) {

    ingredient.quantity++;

    item.totalPrice =

    item.totalPrice + ingredient.price;



    this.saveCart(item);

  }



  decreaseIngredient(item: any, ingredient: any) {

    if (ingredient.quantity > 1) {

      ingredient.quantity--;

      item.totalPrice =

      item.totalPrice - ingredient.price;



      this.saveCart(item);

    }

  }



  deleteItem(id: any) {

    this.cartService.deleteItem(id)

    .subscribe(() => {

      this.loadCart();

    });

  }

}
