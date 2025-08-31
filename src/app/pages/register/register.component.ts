import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="min-h-screen bg-black flex flex-col justify-center py-12 sm:px-6 lg:px-8 text-white">
      <div class="sm:mx-auto sm:w-full sm:max-w-md">
        <div class="text-center">
          <h2 class="mt-6 text-3xl font-extrabold tracking-wide">
            Create Your Account
          </h2>
          <p class="mt-2 text-sm text-gray-400">
            Join ParcelNow today
          </p>
        </div>
      </div>

      <div class="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div class="bg-gray-900 py-8 px-6 shadow-xl rounded-2xl sm:px-10 border border-gray-700">
          <form class="space-y-6" (ngSubmit)="onRegister()" #registerForm="ngForm">
            
            <!-- Customer Name -->
            <div>
              <label for="customer_name" class="block text-sm font-medium text-gray-300">
                Customer Name
              </label>
              <input
                id="customer_name"
                name="customer_name"
                type="text"
                [(ngModel)]="registerData.customer_name"
                required
                class="mt-1 block w-full px-3 py-2 bg-black border border-gray-700 rounded-md placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white sm:text-sm"
                placeholder="Enter your full name"
              />
            </div>

            <!-- Email -->
            <div>
              <label for="email" class="block text-sm font-medium text-gray-300">
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                [(ngModel)]="registerData.email"
                required
                class="mt-1 block w-full px-3 py-2 bg-black border border-gray-700 rounded-md placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white sm:text-sm"
                placeholder="Enter your email address"
              />
            </div>

            <!-- Mobile Number -->
            <div>
              <label class="block text-sm font-medium text-gray-300">
                Mobile Number
              </label>
              <div class="mt-1 flex">
                <select
                  name="countryCode"
                  [(ngModel)]="registerData.countryCode"
                  class="px-3 py-2 bg-black border border-gray-700 text-gray-300 text-sm rounded-l-md focus:outline-none focus:ring-2 focus:ring-white"
                >
                  <option value="+91">🇮🇳 +91</option>
                  <option value="+1">🇺🇸 +1</option>
                  <option value="+44">🇬🇧 +44</option>
                  <option value="+101">+101</option>
                </select>
                <input
                  id="mobile_number"
                  name="mobile_number"
                  type="tel"
                  [(ngModel)]="registerData.mobile_number"
                  required
                  class="flex-1 px-3 py-2 bg-black border border-gray-700 rounded-r-md placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white sm:text-sm"
                  placeholder="Enter mobile number"
                />
              </div>
            </div>

            <!-- Address -->
            <div>
              <label for="address" class="block text-sm font-medium text-gray-300">
                Address
              </label>
              <textarea
                id="address"
                name="address"
                rows="3"
                [(ngModel)]="registerData.address"
                required
                class="mt-1 block w-full px-3 py-2 bg-black border border-gray-700 rounded-md placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white sm:text-sm resize-none"
                placeholder="Enter your complete address"
              ></textarea>
            </div>

            <!-- Password -->
            <div>
              <label for="password" class="block text-sm font-medium text-gray-300">
                Password
              </label>
              <div class="mt-1 relative">
                <input
                  id="password"
                  name="password"
                  [type]="showPassword() ? 'text' : 'password'"
                  [(ngModel)]="registerData.password"
                  required
                  class="block w-full px-3 py-2 bg-black border border-gray-700 rounded-md placeholder-gray-500 pr-10 focus:outline-none focus:ring-2 focus:ring-white sm:text-sm"
                  placeholder="Create a strong password"
                />
                <button type="button" (click)="togglePasswordVisibility()" class="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-white">
                  👁
                </button>
              </div>
            </div>

            <!-- Confirm Password -->
            <div>
              <label for="confirmPassword" class="block text-sm font-medium text-gray-300">
                Confirm Password
              </label>
              <div class="mt-1 relative">
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  [type]="showConfirmPassword() ? 'text' : 'password'"
                  [(ngModel)]="registerData.confirmPassword"
                  required
                  class="block w-full px-3 py-2 bg-black border border-gray-700 rounded-md placeholder-gray-500 pr-10 focus:outline-none focus:ring-2 focus:ring-white sm:text-sm"
                  placeholder="Confirm your password"
                />
                <button type="button" (click)="toggleConfirmPasswordVisibility()" class="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-white">
                  👁
                </button>
              </div>
            </div>

            <!-- Terms & Conditions -->
            <div class="flex items-center">
              <input
                id="agreeTerms"
                name="agreeTerms"
                type="checkbox"
                [(ngModel)]="registerData.agreeTerms"
                required
                class="h-4 w-4 text-white border-gray-700 rounded focus:ring-2 focus:ring-white"
              />
              <label for="agreeTerms" class="ml-2 block text-sm text-gray-400">
                I agree to the
                <a href="#" class="text-white underline">Terms</a> and
                <a href="#" class="text-white underline">Privacy Policy</a>
              </label>
            </div>

            <!-- Error Message -->
            @if (errorMessage()) {
              <div class="rounded-md bg-red-900 border border-red-700 p-3 text-sm text-red-200">
                {{ errorMessage() }}
              </div>
            }

            <!-- CTA Submit Button -->
            <div>
              <button
                type="submit"
                [disabled]="isLoading()"
                class="w-full flex justify-center py-3 px-4 rounded-xl font-semibold bg-white text-black hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                @if (isLoading()) {
                  <span class="animate-pulse">⏳ Creating account...</span>
                } @else {
                  🚀 Create Account
                }
              </button>
            </div>
          </form>

          <!-- Login Redirect -->
          <div class="mt-6 text-center">
            <p class="text-sm text-gray-400">
              Already have an account?
              <button (click)="goToLogin()" class="ml-1 text-white underline hover:text-gray-300">
                Sign in instead
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  `
})
export class RegisterComponent {
  registerData = {
    customer_name: '',
    email: '',
    countryCode: '+91',
    mobile_number: '',
    address: '',
    password: '',
    confirmPassword: '',
    customerPreferences: {
      notifications: true,
      promotions: false,
      newsletter: false,
      smsAlerts: true
    },
    agreeTerms: false
  };

  showPassword = signal(false);
  showConfirmPassword = signal(false);
  isLoading = signal(false);
  errorMessage = signal('');

  constructor(private router: Router, private authService: AuthService) {}

  togglePasswordVisibility() {
    this.showPassword.set(!this.showPassword());
  }

  toggleConfirmPasswordVisibility() {
    this.showConfirmPassword.set(!this.showConfirmPassword());
  }

  async onRegister() {
    this.errorMessage.set('');
    if (!this.registerData.customer_name || !this.registerData.email || 
        !this.registerData.mobile_number || !this.registerData.address ||
        !this.registerData.password || !this.registerData.confirmPassword) {
      this.errorMessage.set('⚠️ Please fill in all required fields');
      return;
    }
    if (this.registerData.password !== this.registerData.confirmPassword) {
      this.errorMessage.set('⚠️ Passwords do not match');
      return;
    }
    if (!this.registerData.agreeTerms) {
      this.errorMessage.set('⚠️ Please agree to the terms and conditions');
      return;
    }

    this.isLoading.set(true);
    try {
      const success = await this.authService.register(this.registerData);
      if (success) {
        this.router.navigate(['/login']);
      } else {
        this.errorMessage.set('❌ Registration failed. Try again.');
      }
    } catch {
      this.errorMessage.set('❌ Registration failed. Try again.');
    } finally {
      this.isLoading.set(false);
    }
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }
}
