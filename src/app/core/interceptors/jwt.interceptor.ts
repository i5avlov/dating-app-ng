import { HttpInterceptorFn } from '@angular/common/http';
import { AuthService } from '../services/auth.service';
import { inject } from '@angular/core';

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  const authService: AuthService = inject(AuthService);

  // User logged in
  if (authService.user()?.token) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${authService.user()?.token}`
      }
    });
  }

  return next(req);
};
