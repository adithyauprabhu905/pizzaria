import { Component } from '@angular/core';

import { Router } from '@angular/router';

import { AuthService } from '../../services/auth.service';



@Component({

  selector: 'app-register',

  templateUrl: './register.component.html',

  styleUrls: ['./register.component.css']

})

export class RegisterComponent {



  registerData = {

    username: "",

    email: "",

    password: ""

  };



  constructor(

    private authService: AuthService,

    private router: Router

  ) { }



  register() {

    this.authService.register(

      this.registerData

    )

    .subscribe((response: any) => {



      alert(response.message);



      if (

        response.message ==

        "Registration successful"

      ) {

        this.router.navigate([

          "/login"

        ]);

      }

    });

  }

}   
