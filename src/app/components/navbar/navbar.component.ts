import { Component, signal } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule],
  template: `
    <nav class="bg-gray-900 shadow-lg backdrop-blur-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-16">
          
          <!-- Logo and brand -->
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <h1 class="text-white text-2xl font-extrabold tracking-wide cursor-pointer 
                         hover:scale-105 transition duration-300"><a routerLink="/" class="hover:text-gray-300 transition">
                Parcel<span class="text-yellow-300">Now</span></a>
              </h1>
            </div>
          </div>

          <!-- Navigation menu (desktop) -->
          <div class="hidden md:flex items-center space-x-6">
            @if (!authService.isLoggedIn()) {
              <button 
                (click)="showLogin()" 
                class="text-white hover:underline underline-offset-4 px-3 py-2 rounded-md text-sm font-medium transition duration-300">
                Login
              </button>
              <button 
                (click)="showRegister()" 
                class="bg-white text-blue-600 hover:bg-gray-100 shadow-md px-4 py-2 rounded-lg text-sm font-semibold transition duration-300">
                Register
              </button>
            }

            @if (authService.isLoggedIn()) {
              <a routerLink="/booking" 
                 class="nav-link text-white">New Booking</a>
              <a routerLink="/previous-bookings" 
                 class="nav-link text-white">Previous Bookings</a>
              <a routerLink="/tracking" 
                 class="nav-link text-white">Track Booking</a>
              <a routerLink="/contact" 
                 class="nav-link text-white">Contact Us</a>
              <a routerLink="/about" 
                 class="nav-link text-white">About Us</a>
              
              <!-- User profile -->
              <div class="flex items-center space-x-4">
                <span class="text-white text-sm italic">Welcome, {{ authService.getUserDisplayName() }}</span>
                <button 
                  (click)="logout()" 
                  class="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg shadow-md text-sm font-semibold transition duration-300">
                  Logout
                </button>
              </div>
            }
          </div>

          <!-- Mobile menu button -->
          <div class="md:hidden flex items-center">
            <button 
              (click)="toggleMobileMenu()"
              class="text-white hover:text-gray-300 focus:outline-none focus:text-gray-300 transition">
              <svg class="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                      d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            </button>
          </div>
        </div>

        <!-- Mobile menu -->
        @if (showMobileMenu()) {
          <div class="md:hidden animate-slideDown bg-blue-700 rounded-lg mt-2 shadow-lg">
            <div class="px-2 pt-2 pb-3 space-y-2 sm:px-3">
              @if (!authService.isLoggedIn()) {
                <button 
                  (click)="showLogin()" 
                  class="mobile-link">Login</button>
                <button 
                  (click)="showRegister()" 
                  class="mobile-link">Register</button>
              }

              @if (authService.isLoggedIn()) {
                <a routerLink="/booking" class="mobile-link">New Booking</a>
                <a routerLink="/previous-bookings" class="mobile-link">Previous Bookings</a>
                <a routerLink="/tracking" class="mobile-link">Track Booking</a>
                <a routerLink="/contact" class="mobile-link">Contact Us</a>
                <a routerLink="/about" class="mobile-link">About Us</a>
                <div class="border-t border-blue-400 pt-4">
                  <span class="text-white block px-3 py-2 text-base font-medium italic">Welcome, {{ authService.getUserDisplayName() }}</span>
                  <button 
                    (click)="logout()" 
                    class="mobile-link bg-red-500 hover:bg-red-600 rounded-md mt-2 text-center">
                    Logout
                  </button>
                </div>
              }
            </div>
          </div>
        }
      </div>
    </nav>
  `,
  styles: [`
    .nav-link {
      @apply text-white px-3 py-2 text-sm font-medium relative transition duration-300;
    }
    .nav-link::after {
      content: '';
      @apply absolute left-0 -bottom-1 w-0 h-[2px] bg-yellow-300 transition-all duration-300;
    }
    .nav-link:hover::after {
      @apply w-full;
    }
    .mobile-link {
      @apply block w-full text-left px-3 py-2 text-white text-base font-medium rounded-md transition duration-300 hover:bg-blue-800;
    }
    @keyframes slideDown {
      from { opacity: 0; transform: translateY(-10px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .animate-slideDown {
      animation: slideDown 0.3s ease-out;
    }
  `]
})

export class NavbarComponent {
  showMobileMenu = signal(false);

  constructor(private router: Router, public authService: AuthService) {}

  // Methods for navigation and user actions
  showLogin() {
    this.router.navigate(['/login']);
  }

  showRegister() {
    this.router.navigate(['/register']);
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/']);
  }

  toggleMobileMenu() {
    this.showMobileMenu.set(!this.showMobileMenu());
  }
}
