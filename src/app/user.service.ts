import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private http: HttpClient) { }
url='https://loginpage-server-1-hgrs.onrender.com/add-user'
geturl='https://loginpage-server-1-hgrs.onrender.com'


register(username:any,password:any):Observable<any>{
  const body = { username, password };
  return this.http.post(this.url, body);
}


usershow():Observable<any>{
  return this.http.get(this.geturl);
}


}
