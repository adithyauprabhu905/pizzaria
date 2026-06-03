import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';



@Injectable({
  providedIn: 'root'
})

export class IngredientService {

  apiUrl = "http://localhost:3000/api/ingredients";

  constructor(private http: HttpClient) { }

  getIngredients(): Observable<any> {

    return this.http.get(this.apiUrl);

  }

}
