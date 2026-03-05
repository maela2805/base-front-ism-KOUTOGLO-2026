import { Injectable } from '@angular/core';
import { User, UserLoginRequest, UserLoginResponse } from '../models/user.model';
import { MOCK_USERS } from '@mocks';
import { ISecurityService } from './interfaces/security.interface.service';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SecurityMockService implements ISecurityService {
  private readonly TOKEN_KEY = 'token';
  private readonly USER_KEY = 'current-user';
  private currentUserSubject= new BehaviorSubject<UserLoginResponse|null> (null);
  public currentUser:Observable<UserLoginResponse|null> = this.currentUserSubject.asObservable();
  private isAuthentificatedSubject= new BehaviorSubject<boolean> (false);

  constructor() { }
  Login(userLoginRequest: UserLoginRequest): UserLoginResponse | null {
    const users = [...MOCK_USERS];
    const user = users.find(u => u.email === userLoginRequest.email && u.password === userLoginRequest.password);
    if (user !== undefined) {
      let userLoginResponse: UserLoginResponse = {
        token: 'fake-jwt-token',
        user: user
      }
      this.saveLocalStorage(userLoginResponse);
      this.currentUserSubject.next(userLoginResponse);
      this.isAuthentificatedSubject.next(true);
      return userLoginResponse;
    }
    return null;
  }

  private saveLocalStorage(userLoginResponse: UserLoginResponse): void {
    localStorage.setItem(this.TOKEN_KEY, userLoginResponse.token!);
    localStorage.setItem(this.USER_KEY, JSON.stringify(userLoginResponse.user))
  }

  getCurrentUser(): UserLoginResponse | null {
    return this.currentUserSubject.getValue();
    // const token = localStorage.getItem(this.TOKEN_KEY);
    // const userJson = localStorage.getItem(this.USER_KEY);
    // if (token && userJson) {
    //   const user: UserLoginResponse = {
    //     user: JSON.parse(userJson)
    //   };
    //   return user;
    // }
    // return null;
  }

  isAuthentificated(): boolean{
    // return localStorage.getItem(this.TOKEN_KEY) !== null;
    return this.isAuthentificatedSubject.getValue();
  }

  logout():void{
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
  }
}
