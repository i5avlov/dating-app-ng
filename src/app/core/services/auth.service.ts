import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { LoginModel } from '../../models/login.model';
import { User } from '../../models/user.model';
import { Observable, tap } from 'rxjs';
import { RegisterModel } from '../../models/register.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // Base authentication url
  private baseUrl = 'http://localhost:4000/api';

  // Current user
  private _user = signal<User | null>(null);

  // Public readonly current user
  public user = this._user.asReadonly();

  constructor(private httpClient: HttpClient) {
    // User data present when user is logged in
    const userData = localStorage.getItem('user');

    // No user
    if (!userData) {
      return;
    }

    // Sets user
    this._user.set(JSON.parse(userData));
  }

  public register(registerData: RegisterModel) {
    return this.httpClient
      .post<User>(this.baseUrl + '/auth/register', registerData)
      .pipe(
        tap((user: User) => {
          this.setUser(user);
        })
      );
  }

  public login(loginData: LoginModel): Observable<User> {
    return this.httpClient
      .post<User>(this.baseUrl + '/auth/login', loginData)
      .pipe(
        tap((user: User) => {
          this.setUser(user);
        })
      );

  }

  // Clears user and user data
  public logout() {
    this._user.set(null);
    localStorage.removeItem('user');
  }

  // Sets user and saves user data until user is logged in
  private setUser(user: User) {
    this._user.set(user);
    localStorage.setItem('user', JSON.stringify(user));
  }
}
