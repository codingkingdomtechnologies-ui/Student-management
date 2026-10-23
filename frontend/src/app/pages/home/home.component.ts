import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { User } from '../../models/auth.models';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
  <main class="page-shell">
    <section class="panel wide">
      <div class="topbar">
        <div>
          <p class="brand">CODING KINGDOM</p>
          <h1>Your home dashboard</h1>
        </div>
        <button class="secondary" type="button" (click)="logout()">Logout</button>
      </div>
      <p class="muted" *ngIf="user">Welcome, <strong>{{ user.full_name }}</strong>. You are signed in.</p>
      <p class="muted" *ngIf="!user && !error">Loading your profile...</p>
      <div *ngIf="error" class="message">{{ error }}</div>

      <div class="stats">
        <div class="stat"><strong>01</strong><span>Authenticated account</span></div>
        <div class="stat"><strong>API</strong><span>FastAPI connected</span></div>
        <div class="stat"><strong>SQL</strong><span>MySQL persistence</span></div>
      </div>

      <h2 style="margin-top: 30px">Welcome to your learning portal</h2>
      <p class="muted">This protected page proves that Angular can call a secured FastAPI endpoint and display the logged-in user's profile.</p>
      <p><a routerLink="/register">Registration page</a></p>
    </section>
  </main>`
})
export class HomeComponent implements OnInit {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  user: User | null = null;
  error = '';

  ngOnInit(): void {
    this.auth.me().subscribe({
      next: user => this.user = user,
      error: () => {
        this.error = 'Your session is invalid or expired. Please log in again.';
        this.auth.logout();
        this.router.navigateByUrl('/login');
      }
    });
  }

  logout(): void {
    this.auth.logout();
    this.router.navigateByUrl('/login');
  }
}
