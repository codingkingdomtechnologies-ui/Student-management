import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthService } from '../../services/auth.service';

@Component({
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
  <main class="page-shell">
    <section class="panel">
      <p class="brand">CODING KINGDOM</p>
      <h1>Welcome back</h1>
      <p class="muted">Sign in to continue to your learning dashboard.</p>
      <form [formGroup]="form" (ngSubmit)="submit()">
        <div class="form-grid">
          <div class="field full">
            <label for="email">Email address</label>
            <input id="email" type="email" formControlName="email" autocomplete="email" placeholder="you@example.com">
          </div>
          <div class="field full">
            <label for="password">Password</label>
            <input id="password" type="password" formControlName="password" autocomplete="current-password" placeholder="At least 8 characters">
          </div>
        </div>
        <button class="primary" type="submit" [disabled]="form.invalid || loading">
          {{ loading ? 'Signing in...' : 'Login' }}
        </button>
      </form>
      <div *ngIf="message" class="message">{{ message }}</div>
      <p class="bottom-link">New here? <a routerLink="/register">Create an account</a></p>
    </section>
  </main>`
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  loading = false;
  message = '';

  form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]]
  });

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading = true;
    this.message = '';
    const { email, password } = this.form.getRawValue();
    this.auth.login(email, password).pipe(finalize(() => this.loading = false)).subscribe({
      next: () => this.router.navigateByUrl('/home'),
      error: (error) => this.message = error?.error?.detail ?? 'Login failed. Check your API and credentials.'
    });
  }
}
