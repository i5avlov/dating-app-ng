import { Component, OnInit } from '@angular/core';
import { UsersService } from '../../../core/services/users.service';
import { UsersPaginatedModel } from '../../../models/users.paginated.model';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [],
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

}
