import { Component, OnInit } from '@angular/core';
import { UsersService } from '../../../core/services/users.service';
import { UserProfileModel } from '../../../models/users/user.profile.model';
import { ActivatedRoute } from '@angular/router';
import { UserIndexModel } from '../../../models/users/user.index.model';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class ProfileComponent implements OnInit {
  public userProfileData: UserProfileModel | null = null;
  public currentUserId: string | undefined;

  public constructor(
    private usersService: UsersService,
    private authService: AuthService,
    private route: ActivatedRoute
  ) {}

  public ngOnInit() {
    const userId: string | null = this.route.snapshot.paramMap.get('userId');
    this.currentUserId = this.authService.user()?.id;

    this.usersService
      .getProfileDataById(userId)
      .subscribe(profileData => {
        this.userProfileData = profileData;
      });
  }

  public getUserName(firstName?: string, lastName?: string) {
    return this.usersService.getUserName(firstName, lastName);
  }

  public getUserAge(dateOfBirth?: string) {
    return this.usersService.getUserAge(dateOfBirth);
  }

}
