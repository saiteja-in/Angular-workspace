import { HttpClient, HttpHeaders } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { map, Observable } from "rxjs";



const AUTH_API="https://jsonplaceholder.typicode.com";
const httpOptions={
  headers:new HttpHeaders({'Content-Type':'application/json'})
}
@Injectable({
  providedIn:'root'
})
export class UserService {
  private router=inject(Router)
  private http=inject(HttpClient)
  getTodos():Observable<any[]>{
    return this.http.get<any[]>(
      AUTH_API+'/users',httpOptions
    ).pipe(
      map((users:any[])=>{
        return users
      }),
      map((users:any[])=>{
        return users.map((user)=>user.email)
      })
    )
  }
}
