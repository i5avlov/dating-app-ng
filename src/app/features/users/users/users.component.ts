import { Component, OnInit, signal } from '@angular/core';
import { UsersService } from '../../../core/services/users.service';
import { UsersPaginatedModel } from '../../../models/users.paginated.model';
import { map } from 'rxjs';
import { UserIndexModel } from '../../../models/user.index.model';
import { SlicePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [RouterLink, SlicePipe],
  templateUrl: './users.component.html',
  styleUrl: './users.component.scss'
})
export class UsersComponent implements OnInit {
  public usersPaginated = signal<UsersPaginatedModel | null>(null);

  public pageNumber = signal<string | null>('');
  public usersPerPageCount = signal<string | null>('');

  public constructor(
    private usersService: UsersService,
    private route: ActivatedRoute)
  {

  }

  public ngOnInit() {
    this.usersService
      .getAll(this.pageNumber() ?? '', this.usersPerPageCount() ?? '')
      .subscribe(usersPaginated => {
        this.usersPaginated.set(usersPaginated);
      });

    this.route.queryParamMap
      .subscribe(queryParams => {
        this.pageNumber.set(queryParams.get('pageNumber'));
        this.usersService
          .getAll(this.pageNumber() ?? '', this.usersPerPageCount() ?? '')
          .subscribe(usersPaginated => {
            this.usersPaginated.set(usersPaginated);
          });
      });

    this.route.queryParamMap
      .subscribe(queryParams => this.usersPerPageCount.set(queryParams.get('usersPerPageCount')));


  }

  public getUserName(user: UserIndexModel) {
    return this.usersService.getUserName(user.firstName, user.lastName);
  }

  public getUserAge(user: UserIndexModel) {
    return this.usersService.getUserAge(user.dateOfBirth);
  }

}
