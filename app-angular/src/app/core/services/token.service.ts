import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { UserInfo } from '../../model/UserInfo';

@Injectable({
  providedIn: 'root'
})
export class TokenService {

  private user$ = new BehaviorSubject<UserInfo | null>(null);

  setUser(user: UserInfo) {
    this.user$.next(user);
  }

  getUser$() {
    return this.user$.asObservable();
  }

  hasRole(role: string) {
    return this.user$.value?.roles.includes(role) ?? false;
  }

  clear() {
    this.user$.next(null);
  }

  saveTokenToLocalstorage(token: any) {
    localStorage.setItem('access_token', token);
  }

  getTokenToLocalstorage(): string | null {
    return localStorage.getItem('access_token') as string | null;
  }
}
