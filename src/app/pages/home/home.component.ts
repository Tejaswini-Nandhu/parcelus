import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen bg-black text-white">
      <!-- Hero Section -->
      <div class="bg-gradient-to-r from-gray-900 to-black">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div class="text-center">
            <h1 class="text-4xl md:text-6xl font-bold mb-6">
              Welcome to Parcel<span class="text-yellow-300">Now</span>
            </h1>
            <p class="text-xl md:text-2xl mb-8 text-gray-300">
              Manage bookings with speed, simplicity, and security
            </p>
            <div class="space-x-4">
              <button class="bg-white text-black hover:bg-gray-200 px-8 py-3 rounded-lg font-semibold text-lg transition duration-300">
                Start Booking
              </button>
              <button class="border-2 border-white text-white hover:bg-white hover:text-black px-8 py-3 rounded-lg font-semibold text-lg transition duration-300">
                Explore More
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Features Section -->
      <div class="py-16 bg-black">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center mb-12">
            <h2 class="text-3xl font-bold text-white mb-4">What We Offer</h2>
            <p class="text-lg text-gray-400">Powerful tools to make your booking journey effortless</p>
          </div>
          
          <div class="grid md:grid-cols-3 gap-8">
            <div class="text-center p-6 bg-gray-900 rounded-lg shadow-md hover:shadow-xl transition duration-300">
              <div class="w-16 h-16 bg-white text-black rounded-full flex items-center justify-center mx-auto mb-4">
                <span class="text-2xl font-bold">✔</span>
              </div>
              <h3 class="text-xl font-semibold mb-2">Quick Reservations</h3>
              <p class="text-gray-400">Reserve your slots instantly with a user-friendly system.</p>
            </div>
            
            <div class="text-center p-6 bg-gray-900 rounded-lg shadow-md hover:shadow-xl transition duration-300">
              <div class="w-16 h-16 bg-white text-black rounded-full flex items-center justify-center mx-auto mb-4">
                <span class="text-2xl font-bold">⏱</span>
              </div>
              <h3 class="text-xl font-semibold mb-2">Live Tracking</h3>
              <p class="text-gray-400">Monitor your bookings in real time with detailed updates.</p>
            </div>
            
            <div class="text-center p-6 bg-gray-900 rounded-lg shadow-md hover:shadow-xl transition duration-300">
              <div class="w-16 h-16 bg-white text-black rounded-full flex items-center justify-center mx-auto mb-4">
                <span class="text-2xl font-bold">💬</span>
              </div>
              <h3 class="text-xl font-semibold mb-2">24/7 Assistance</h3>
              <p class="text-gray-400">Reach our dedicated support anytime, anywhere you need.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class HomeComponent {
}
