import { Component } from '@angular/core';

import { Router } from '@angular/router';

import { AuthService } from '../../services/auth.service';



@Component({

  selector: 'app-login',

  templateUrl: './login.component.html',

  styleUrls: ['./login.component.css']

})

export class LoginComponent {



  loginData = {

    email: "",

    password: ""

  };



  constructor(

    private authService: AuthService,

    private router: Router

  ) { }



  login() {



    this.authService.login(

      this.loginData

    )

    .subscribe((response: any) => {



      if (response.token) {



        localStorage.setItem(

          "token",

          response.token

        );



        localStorage.setItem(

          "username",

          response.username

        );



        alert("Login Successful");



        window.location.href = "/";

      }

      else {

        alert(response.message);

      }

    });

  }

}
