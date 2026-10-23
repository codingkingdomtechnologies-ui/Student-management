import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthService } from '../../services/auth.service';
import { LocationService } from '../../services/location.service';
import { LocationOption } from '../../models/auth.models';

@Component({
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
  <main class="page-shell">
    <section class="panel wide">
      <p class="brand">CODING KINGDOM</p>
      <h1>Create your account</h1>
      <p class="muted">Your registration is saved in MySQL through the FastAPI backend.</p>

      <form [formGroup]="form" (ngSubmit)="submit()">
        <div class="form-grid">
          <div class="field full">
            <label for="full_name">Full name</label>
            <input id="full_name" formControlName="full_name" autocomplete="name" placeholder="Your full name">
          </div>
          <div class="field">
            <label for="email">Email address</label>
            <input id="email" type="email" formControlName="email" autocomplete="email" placeholder="you@example.com">
          </div>
          <div class="field">
            <label for="password">Password</label>
            <input id="password" type="password" formControlName="password" autocomplete="new-password" placeholder="Minimum 8 characters">
          </div>
          <div class="field">
            <label for="country">Country</label>
            <select id="country" formControlName="country_id" (change)="onCountryChange()">
              <option value="">Select country</option>
              <option *ngFor="let item of countries" [value]="item.id">{{ item.name }}</option>
            </select>
          </div>
          <div class="field">
            <label for="state">State / region</label>
            <select id="state" formControlName="state_id" (change)="onStateChange()">
              <option value="">Select state</option>
              <option *ngFor="let item of states" [value]="item.id">{{ item.name }}</option>
            </select>
          </div>
          <div class="field full">
            <label for="city">City</label>
            <select id="city" formControlName="city_id">
              <option value="">Select city</option>
              <option *ngFor="let item of cities" [value]="item.id">{{ item.name }}</option>
            </select>
          </div>
        </div>
        <button class="primary" type="submit" [disabled]="form.invalid || loading">
          {{ loading ? 'Creating account...' : 'Register' }}
        </button>
      </form>

      <div *ngIf="message" class="message" [class.success]="success">{{ message }}</div>
      <p class="bottom-link">Already registered? <a routerLink="/login">Login</a></p>
    </section>
  </main>`
})
export class RegisterComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly locations = inject(LocationService);
  private readonly router = inject(Router);

  countries: LocationOption[] = [];
  states: LocationOption[] = [];
  cities: LocationOption[] = [];
  loading = false;
  success = false;
  message = '';

  form = this.fb.nonNullable.group({
    full_name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(120)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(128)]],
    country_id: ['', Validators.required],
    state_id: ['', Validators.required],
    city_id: ['', Validators.required]
  });

  ngOnInit(): void {
    this.locations.getCountries().subscribe({
      next: items => this.countries = items,
      error: () => this.message = 'Could not load countries. Check that the backend and database are running.'
    });
  }

  onCountryChange(): void {
    const countryId = Number(this.form.controls.country_id.value);
    this.states = [];
    this.cities = [];
    this.form.controls.state_id.setValue('');
    this.form.controls.city_id.setValue('');
    if (countryId > 0) {
      this.locations.getStates(countryId).subscribe({
        next: items => this.states = items,
        error: () => this.message = 'Could not load states.'
      });
    }
  }

  onStateChange(): void {
    const stateId = Number(this.form.controls.state_id.value);
    this.cities = [];
    this.form.controls.city_id.setValue('');
    if (stateId > 0) {
      this.locations.getCities(stateId).subscribe({
        next: items => this.cities = items,
        error: () => this.message = 'Could not load cities.'
      });
    }
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading = true;
    this.message = '';
    this.success = false;
    const value = this.form.getRawValue();
    this.auth.register({
      full_name: value.full_name.trim(),
      email: value.email.trim(),
      password: value.password,
      country_id: Number(value.country_id),
      state_id: Number(value.state_id),
      city_id: Number(value.city_id)
    }).pipe(finalize(() => this.loading = false)).subscribe({
      next: () => {
        this.success = true;
        this.message = 'Account created successfully. Redirecting to login...';
        setTimeout(() => this.router.navigateByUrl('/login'), 900);
      },
      error: error => this.message = error?.error?.detail ?? 'Registration failed. Please try again.'
    });
  }
}
