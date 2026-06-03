import { NgModule } from '@angular/core';

import {
  RouterModule,
  Routes
} from '@angular/router';

import { HomeComponent } from './components/home/home.component';

import { OrderPizzaComponent } from './components/order-pizza/order-pizza.component';

import { CustomizePizzaComponent } from './components/customize-pizza/customize-pizza.component';

import { ShoppingCartComponent } from './components/shopping-cart/shopping-cart.component';

import { LoginComponent } from './components/login/login.component';

import { RegisterComponent } from './components/register/register.component';

import { AuthGuard } from './guards/auth.guard';



const routes: Routes = [

  {
    path: "",
    component: HomeComponent
  },

  {
    path: "login",
    component: LoginComponent
  },

  {
    path: "register",
    component: RegisterComponent
  },

  {
    path: "order-pizza",
    component: OrderPizzaComponent,
    canActivate: [AuthGuard]
  },

  {
    path: "customize-pizza",
    component: CustomizePizzaComponent,
    canActivate: [AuthGuard]
  },

  {
    path: "shopping-cart",
    component: ShoppingCartComponent,
    canActivate: [AuthGuard]
  }

];



@NgModule({

  imports: [

    RouterModule.forRoot(routes)

  ],

  exports: [

    RouterModule

  ]

})

export class AppRoutingModule { }
