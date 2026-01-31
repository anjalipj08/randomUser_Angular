import { Component, OnInit } from '@angular/core';
import { Apiservice } from '../../services/apiservice';

@Component({
  selector: 'app-landing-page',
  imports: [],
  templateUrl: './landing-page.html',
  styleUrl: './landing-page.css',
})
export class LandingPage implements OnInit {
  user:any=[]
  showCard = false;

  constructor(private api:Apiservice){}
  ngOnInit(): void {
    this.getUser()
  }

  getUser(){
    this.api.getUserAPI().subscribe({
      next:(res:any)=>{
        console.log(res.results)
        this.user=res.results
        this.showCard = true;
      },
      error:(err:any)=>{
        console.log("Error"+err)
      }
    })
  }

}
