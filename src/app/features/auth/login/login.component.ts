import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, ValidationErrors } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  protected loginForm: FormGroup;

  public constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(5)]]
    });
  }

  // Email form field
  public get email() {
    return this.loginForm.get('email');
  }

  // Password form field
  public get password() {
    return this.loginForm.get('password');
  }

  public isEmailError() {
    return (this.email?.touched || this.email?.dirty) && !this.email?.valid;

  }

  public isPasswordError() {
    return (this.password?.touched || this.password?.dirty) && !this.password?.valid;
  }

  public isFormValid() {
    return this.loginForm.valid;
  }

  public emailErrorMessage() {
    const errors: ValidationErrors | null | undefined = this.email?.errors;

    if (errors?.['required']) {
      return 'Required';

    } else if (errors?.['email']) {
      return 'Not valid email';

    }

    return '';

  }

  public passwordErrorMessage() {
    const errors: ValidationErrors | null | undefined = this.password?.errors;

    if (errors?.['required']) {
      return 'Required';

    } else if (errors?.['minlength']) {
      return 'Min length of 5 characters required';
    }

    return '';

  }

  public onSubmit() {
    // Form is not valid
    if (this.isFormValid() === false) {
      return;
    }

    console.log(this.loginForm.value);

    // Send form data
    const { email, password } = this.loginForm.value;
    this.authService
      .login({
        email: email,
        password: password
      })
      .subscribe({
        next: (user) => {
          // Login success
          this.router.navigate(['/home']);
        },
        error: (err) => {
          // Server error
          this.markAsTouched();
          console.log(err.message);
        }
      });
  }

  // Triggers validation
  private markAsTouched() {
    Object.keys(this.loginForm.controls).forEach(key => {
      const control = this.loginForm.get(key);
      control?.markAsTouched();
    });
  }



}
