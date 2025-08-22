import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { Observable, of } from 'rxjs';
import { UsersPaginatedModel } from '../../models/users.paginated.model';
import { UserProfileModel } from '../../models/user.profile.model';
import { UserIndexModel } from '../../models/user.index.model';

@Injectable({
  providedIn: 'root'
})
export class UsersService {
  private baseUrl: string = 'http://localhost:5000';

  constructor(private httpClient: HttpClient) { }

  public getAll(pageNumber: string, usersPerPageCount: string): Observable<UsersPaginatedModel> {
    return this.httpClient.get<UsersPaginatedModel>(this.baseUrl + '/users' + '?pageNumber=' + pageNumber + '&usersPerPageCount=' + usersPerPageCount);
  }

  public getProfileDataById(userId: string | null): Observable<UserProfileModel | null> {
    if (userId === null) {
      return of(null);
    }
    return this.httpClient.get<UserProfileModel>(this.baseUrl + `/users/${userId}/profile`);
  }

  public getUserName(firstName?: string, lastName?: string) {
    return `${firstName} ${lastName}`;
  }

   public getUserAge(dateOfBirth?: Date) {
      if (!dateOfBirth) {
        return;
      }

      const now = new Date(Date.now());
      const birthdate = new Date(dateOfBirth);

      let age = now.getFullYear() - birthdate.getFullYear();
      const yearsAgo = new Date(Date.now());
      yearsAgo.setFullYear(now.getFullYear() - age);
      if (yearsAgo.getMonth() < birthdate.getMonth()
          || (birthdate.getMonth() === yearsAgo.getMonth() && yearsAgo.getDate() < birthdate.getDate())) {
              age -= 1;
      }

      return age;
    }
}
