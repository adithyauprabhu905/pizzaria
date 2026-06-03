import { Component, OnInit } from '@angular/core';

import { Router } from '@angular/router';



@Component({

  selector: 'app-navbar',

  templateUrl: './navbar.component.html',

  styleUrls: ['./navbar.component.css']

})

export class NavbarComponent implements OnInit {



  isLoggedIn = false;



  constructor(

    private router: Router

  ) { }



  ngOnInit(): void {

    this.checkLogin();

  }



  checkLogin() {



    const token = localStorage.getItem(

      "token"

    );



    this.isLoggedIn = !!token;

  }



  goToCustomizePizza() {



    alert(

      "Please select a pizza to customize"

    );



    this.router.navigate([

      "/order-pizza"

    ]);

  }



  logout() {



    localStorage.removeItem(

      "token"

    );



    localStorage.removeItem(

      "username"

    );



    sessionStorage.removeItem(

      "selectedPizza"

    );



    this.isLoggedIn = false;



    this.router.navigate([

      "/login"

    ]);

  }



  toggleDarkMode() {



    document.body.classList.toggle(

      "dark-mode"

    );

  }

}
