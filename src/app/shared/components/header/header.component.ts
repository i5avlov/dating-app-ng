import { Component, computed, Signal, signal } from '@angular/core';
import { RouterLink } from "@angular/router";
import { AuthService } from '../../../core/services/auth.service';
import { UserAuthModel } from '../../../models/users/user.auth.model';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  protected user: Signal<UserAuthModel | null> = signal(null);

  public constructor(private authService: AuthService) {
    this.user = computed(authService.user);
  }

  protected logout() {
    this.authService.logout();
  }

}
