import { Component, ElementRef, OnInit, signal, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { FormsApi } from '../shared/forms-api/forms-api';
import { Spinner } from '../spinner/spinner';

@Component({
  selector: 'app-login',
  imports: [FormsModule, ReactiveFormsModule, Spinner],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit {
  loginForm!: FormGroup;
  isLoading = signal(false);
  @ViewChild('emailInput') emailInput!: ElementRef;
  @ViewChild('login') login!: ElementRef;
  constructor(
    private userService: FormsApi,
    private fb: FormBuilder,
    private router: Router
  ) { }
  ngOnInit() {
    this.loginForm = this.fb.group({
      u_email: ['', [Validators.required, Validators.email]],
      u_password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }
  focusPassword(field: any) {
    field?.focus();
  }
  focus(event: any) {
    event?.preventDefault();
    this.login.nativeElement.focus();
  }
  ngAfterContentInit(element: any) {
    setTimeout(() => {
      this.emailInput.nativeElement.focus();
    }, 10)
  }
  loginUser() {
    if (this.loginForm.invalid) {
      console.log("please enter valid credentials");
      return;
    }
    this.isLoading.set(true);
    const reqPayLoad = {
      identifier: this.loginForm.get('u_email')?.value,
      u_password: btoa(this.loginForm.get('u_password')?.value)
    };
    this.userService.loginUser(reqPayLoad).subscribe({
      next: (res: any) => {
        if (res?.status === 'success') {
          this.isLoading.set(false);
          localStorage.setItem('u_email', res?.email);
          localStorage.setItem('u_username', res?.userName);
          localStorage.setItem('userId', res?.userId);
          this.router.navigate([res?.isAdmin ? '/admin' : '/user']);
        }
      },
      error: (err: any) => {
        this.isLoading.set(false);
      }
    });
  }
}
