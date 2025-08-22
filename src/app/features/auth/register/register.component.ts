import { Component } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
  protected registerForm: FormGroup;
  public genders = [{ id: 1, name: 'male' }, { id: 2, name: 'female' }];
  public cities = [{ id: 1, name: 'Sofia' }, { id: 2, name: 'Plovdiv' }, { id: 3, name: 'Bourgas' }];

  public constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.registerForm = this.formBuilder.group({
      firstName: ['', [Validators.required, Validators.minLength(3)]],
      lastName: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      imageUrl: ['', [this.urlValidator]],
      description: ['', [Validators.required]],
      interests: [''],
      lookingFor: [''],
      passwords: this.formBuilder.group({
        password: ['', [Validators.required, Validators.minLength(5), Validators.pattern(/[a-zA-Z0-9]+/)]],
        repeatPassword: [''],
      }, {
        validators: [this.passwordsMatchValidator]
      }),
      dateOfBirth: ['', [Validators.required]],
      gender: ['', [Validators.required, Validators.minLength(4)]],
      city: ['', [Validators.required]]
    });
  }

  public onSubmit() {
    // Form is not valid
    if (this.registerForm.valid === false) {
      return;
    }

    const {
      firstName, lastName, email, imageUrl, description, interests, lookingFor, dateOfBirth, gender, city, passwords
    } = this.registerForm.value;

    this.authService
      .register({
        firstName, lastName, email, imageUrl, description, interests, lookingFor, dateOfBirth, gender, city, password: passwords.password
      })
      .subscribe({
        next: () => {
          this.router.navigate(['']);
        },
        error: (err) => {
          console.log(err.message);
        }
      });

  }

  public get firstName() {
    return this.registerForm.get('firstName');
  }

  public get lastName() {
    return this.registerForm.get('lastName');
  }

  public get email() {
    return this.registerForm.get('email');
  }

  public get imageUrl() {
    return this.registerForm.get('imageUrl');
  }

  public get description() {
    return this.registerForm.get('description');
  }

  public get interests() {
    return this.registerForm.get('interests');
  }

  public get lookingFor() {
    return this.registerForm.get('lookingFor');
  }

  public get dateOfBirth() {
    return this.registerForm.get('dateOfBirth');
  }

  public get gender() {
    return this.registerForm.get('gender');
  }

  public get city() {
    return this.registerForm.get('city');
  }

  public get passwords() {
    return this.registerForm.get('passwords');

  }

  public get password() {
    return this.passwords?.get('password');
  }

  public get repeatPassword() {
    return this.passwords?.get('repeatPassword');
  }

  public isError(control: AbstractControl | null): boolean {
    // console.log(control);
    return (control?.touched || control?.dirty) && !control.valid || false;
  }

  public errorMessage(control: AbstractControl | null): string {
    const errors = control?.errors;

    if (errors?.['required']) {
      return `Field is required`;
    } else if (errors?.['minlength']) {
      const minLength = errors?.['minlength'].requiredLength;
      return `At least ${minLength} characters required`;
    } else if (errors?.['url']) {
      return `Enter a valid address`;
    } else if (errors?.['email']) {
      return `Enter a valid email address`;
    } else if (errors?.['passwordsMismatch']) {
      return `Passwords do not match`;
    }

    return '';

  }

  // public isError(controlName: string): boolean {
  //   const control = this.registerForm.get(controlName);
  //   return (control?.touched || control?.dirty) && !control.valid || false;
  // }

  // public errorMessage(controlName: string) {
  //   const errors = this.registerForm.get(controlName)?.errors;

  //   if (errors?.['required']) {
  //     return `Field is required`;

  //   } else if (errors?.['minlength']) {
  //     const minLength = errors?.['minlength'].requiredLength;
  //     return `At least ${minLength} characters required`;
  //   } else if (errors?.['pattern']) {
  //     return `Enter a valid address`;
  //   } else if (errors?.['passwordsMismatch']) {
  //     return `Enter a valid address`;
  //   }

  //   return '';

  // }

  private urlValidator(control: AbstractControl): ValidationErrors | null {
    return !control.value || new RegExp(/^https?:\/\//).test(control.value)
      ? null
      : { url: true };
  }

  private passwordsMatchValidator(control: AbstractControl): ValidationErrors | null {
    const password = control.get('password');
    const repeatPassword = control.get('repeatPassword');

    if (password?.value !== repeatPassword?.value) {
      return { passwordsMismatch: true };
    }

    return null;

  }

}
