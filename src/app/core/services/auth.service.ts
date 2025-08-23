import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { LoginModel } from '../../models/auth/login.model';
import { UserAuthModel } from '../../models/users/user.auth.model';
import { Observable, tap } from 'rxjs';
import { RegisterModel } from '../../models/auth/register.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // Base authentication url
  private baseUrl = 'http://localhost:5000';

  // Current user
  private _user = signal<UserAuthModel | null>(null);

  // Public readonly current users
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

  public register(registerData: RegisterModel): Observable<UserAuthModel> {
    return this.httpClient
      .post<UserAuthModel>(this.baseUrl + '/auth/register', registerData)
      .pipe(
        tap((user: UserAuthModel) => {
          this.setUser(user);
        })
      );
  }

  public login(loginData: LoginModel): Observable<UserAuthModel> {
    return this.httpClient
      .post<UserAuthModel>(this.baseUrl + '/auth/login', loginData)
      .pipe(
        tap((user: UserAuthModel) => {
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
  private setUser(user: UserAuthModel) {
    this._user.set(user);
    localStorage.setItem('user', JSON.stringify(user));
  }
}
