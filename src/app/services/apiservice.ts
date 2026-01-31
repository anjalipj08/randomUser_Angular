import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Apiservice {
  constructor(private http:HttpClient){}

  baseUrl:string ='https://randomuser.me/api/'

  getUserAPI(){
    return this.http.get(this.baseUrl)
  }
}
