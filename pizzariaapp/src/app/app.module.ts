import { NgModule } from '@angular/core';

import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';

import { AppComponent } from './app.component';

import { NavbarComponent } from './components/navbar/navbar.component';

import { HomeComponent } from './components/home/home.component';

import { OrderPizzaComponent } from './components/order-pizza/order-pizza.component';

import { CustomizePizzaComponent } from './components/customize-pizza/customize-pizza.component';

import { ShoppingCartComponent } from './components/shopping-cart/shopping-cart.component';

import { HttpClientModule } from '@angular/common/http';

import { FormsModule } from '@angular/forms';

import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { LoginComponent } from './components/login/login.component';

import { RegisterComponent } from './components/register/register.component';



@NgModule({

  declarations: [

    AppComponent,

    NavbarComponent,

    HomeComponent,

    OrderPizzaComponent,

    CustomizePizzaComponent,

    ShoppingCartComponent,

    LoginComponent,

    RegisterComponent

  ],

  imports: [

    BrowserModule,

    AppRoutingModule,

    HttpClientModule,

    FormsModule,

    BrowserAnimationsModule

  ],

  providers: [],

  bootstrap: [AppComponent]

})

export class AppModule { }
