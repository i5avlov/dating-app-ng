import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { LoginComponent } from './features/auth/login/login.component';
import { RegisterComponent } from './features/auth/register/register.component';
import { UsersComponent } from './features/users/users/users.component';
import { MessagesComponent } from './features/messages/messages/messages.component';
import { ProfileComponent } from './features/users/profile/profile.component';
import { ConversationComponent } from './features/messages/conversation/conversation.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', component: HomeComponent },

  { path: 'auth', children: [
    { path: 'register', component: RegisterComponent },
    { path: 'login', component: LoginComponent },
  ]},

  { path: 'users', children: [
    { path: '', component: UsersComponent },
    { path: ':userId/profile', canActivate: [authGuard], component: ProfileComponent }
  ]},

  { path: 'messages', canActivate: [authGuard], children: [
    { path: '', component: MessagesComponent },
    { path: 'users/:userId/conversation', component: ConversationComponent }
  ]},

  { path: '**', component: HomeComponent, pathMatch: 'full' }
];
