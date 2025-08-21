import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { Observable, of } from 'rxjs';
import { UsersPaginatedModel } from '../../models/users.paginated.model';
import { UserProfileModel } from '../../models/user.profile.model';

@Injectable({
  providedIn: 'root'
})
export class UsersService {
  private baseUrl: string = 'http://localhost:5000';

  constructor(private httpClient: HttpClient) { }

  public getAll(): Observable<UsersPaginatedModel> {
    return this.httpClient.get<UsersPaginatedModel>(this.baseUrl + '/users');
  }

  public getProfileDataById(userId: string | null): Observable<UserProfileModel | null> {
    if (userId === null) {
      return of(null);
    }
    return this.httpClient.get<UserProfileModel>(this.baseUrl + `/users/${userId}/profile`);
  }
}
