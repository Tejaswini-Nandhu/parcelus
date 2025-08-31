import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="min-h-screen bg-black flex items-center justify-center px-4">
      <div class="max-w-md w-full space-y-8 bg-gray-900 p-8 rounded-2xl shadow-xl">
        
        <!-- Header -->
        <div class="text-center">
          <h2 class="mt-2 text-3xl font-extrabold text-white">Welcome Back</h2>
          <p class="mt-2 text-sm text-gray-400">Sign in to continue to <span class="font-semibold">ParcelNow</span></p>
        </div>

        <!-- Form -->
        <form class="mt-8 space-y-6" (ngSubmit)="onLogin()" #loginForm="ngForm">
          
          <!-- User ID -->
          <div>
            <label for="userId" class="block text-sm font-medium text-gray-300">User ID</label>
            <input
              id="userId"
              name="userId"
              type="text"
              [(ngModel)]="loginData.userId"
              required
              class="mt-1 block w-full px-3 py-2 bg-black border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white sm:text-sm"
              placeholder="Enter your user ID"
            />
            @if (showError() && !loginData.userId) {
              <p class="mt-2 text-sm text-red-500">User ID is required</p>
            }
          </div>

          <!-- Password -->
          <div>
            <label for="password" class="block text-sm font-medium text-gray-300">Password</label>
            <div class="mt-1 relative">
              <input
                id="password"
                name="password"
                [type]="showPassword() ? 'text' : 'password'"
                [(ngModel)]="loginData.password"
                required
                class="block w-full px-3 py-2 bg-black border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white sm:text-sm pr-10"
                placeholder="Enter your password"
              />
              <button
                type="button"
                (click)="togglePasswordVisibility()"
                class="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-white"
              >
                @if (showPassword()) {
                  <!-- Hide password icon -->
                  <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21"></path>
                  </svg>
                } @else {
                  <!-- Show password icon -->
                  <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                  </svg>
                }
              </button>
            </div>
            @if (showError() && !loginData.password) {
              <p class="mt-2 text-sm text-red-500">Password is required</p>
            }
          </div>

          <!-- Remember + Forgot -->
          <div class="flex items-center justify-between">
            <label class="flex items-center text-sm text-gray-400">
              <input
                id="rememberMe"
                name="rememberMe"
                type="checkbox"
                [(ngModel)]="loginData.rememberMe"
                class="h-4 w-4 rounded border-gray-700 bg-black text-white focus:ring-white"
              />
              <span class="ml-2">Remember me</span>
            </label>
            <a href="#" class="text-sm text-gray-400 hover:text-white">Forgot password?</a>
          </div>

          <!-- Error Message -->
          @if (errorMessage()) {
            <div class="rounded-lg bg-red-900/30 border border-red-500 p-3 text-red-400 text-sm">
              {{ errorMessage() }}
            </div>
          }

          <!-- Submit Button -->
          <div>
            <button
              type="submit"
              [disabled]="isLoading()"
              class="w-full flex justify-center py-3 px-4 border border-white text-white rounded-lg font-semibold bg-black hover:bg-white hover:text-black transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              @if (isLoading()) {
                <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Signing in...
              } @else {
                Sign in
              }
            </button>
          </div>
        </form>

        <!-- Divider -->
        <div class="mt-6">
          <div class="flex items-center">
            <div class="w-full border-t border-gray-700"></div>
            <span class="px-3 text-sm text-gray-500">or</span>
            <div class="w-full border-t border-gray-700"></div>
          </div>
        </div>

        <!-- Register Button -->
        <div class="mt-6">
          <button
            type="button"
            (click)="goToRegister()"
            class="w-full py-3 px-4 rounded-lg border border-gray-700 bg-gray-800 text-gray-300 font-medium hover:bg-white hover:text-black transition"
          >
            Create a new account
          </button>
        </div>
      </div>
    </div>
  `
})
export class LoginComponent {
  loginData = {
    userId: '',
    password: '',
    rememberMe: false
  };

  showPassword = signal(false);
  showError = signal(false);
  isLoading = signal(false);
  errorMessage = signal('');

  constructor(private router: Router, private authService: AuthService) {}

  togglePasswordVisibility() {
    this.showPassword.set(!this.showPassword());
  }

  async onLogin() {
    this.showError.set(true);
    if (!this.loginData.userId || !this.loginData.password) {
      this.errorMessage.set('Please fill in all required fields');
      return;
    }

    this.isLoading.set(true);
    this.errorMessage.set('');

    try {
      const success = await this.authService.login(this.loginData.userId, this.loginData.password);
      if (success) {
        this.router.navigate(['/']);
      } else {
        this.errorMessage.set('Invalid user ID or password');
      }
    } catch (error) {
      this.errorMessage.set('Login failed. Please try again.');
    } finally {
      this.isLoading.set(false);
    }
  }

  goToRegister() {
    this.router.navigate(['/register']);
  }
}
