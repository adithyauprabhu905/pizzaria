import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';



@Injectable({
  providedIn: 'root'
})

export class CartService {

  apiUrl = "http://localhost:3000/api/cart";



  constructor(

    private http: HttpClient

  ) { }



  addToCart(data: any): Observable<any> {

    return this.http.post(

      this.apiUrl,

      data

    );

  }



  getCartItems(): Observable<any> {

    return this.http.get(this.apiUrl);

  }



  updateCart(id: string, data: any): Observable<any> {

    return this.http.put(

      `${this.apiUrl}/update/${id}`,

      data

    );

  }



  deleteItem(id: string): Observable<any> {

    return this.http.delete(

      `${this.apiUrl}/${id}`

    );

  }

}
