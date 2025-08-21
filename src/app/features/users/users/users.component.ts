import { Component, OnInit } from '@angular/core';
import { UsersService } from '../../../core/services/users.service';
import { UsersPaginatedModel } from '../../../models/users.paginated.model';
import { map } from 'rxjs';
import { UserIndexModel } from '../../../models/user.index.model';
import { SlicePipe } from '@angular/common';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [SlicePipe],
  templateUrl: './users.component.html',
  styleUrl: './users.component.scss'
})
export class UsersComponent implements OnInit {
  public usersPaginated: UsersPaginatedModel | null = null;

  public constructor(private usersService: UsersService) {

  }

  public ngOnInit() {
    this.usersService
      .getAll()
      .subscribe(usersPaginated => {
        this.usersPaginated = usersPaginated;
      });
  }

  public getUserName(user: UserIndexModel) {
    return this.usersService.getUserName(user.firstName, user.lastName);
  }

  public getUserAge(user: UserIndexModel) {
    return this.usersService.getUserAge(user.dateOfBirth);
  }

}
