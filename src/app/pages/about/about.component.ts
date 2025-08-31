import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen bg-black text-white">
      <!-- Hero Section -->
      <div class="bg-gradient-to-r from-gray-900 to-black py-20">
        <div class="max-w-6xl mx-auto px-6 text-center">
          <h1 class="text-5xl font-extrabold mb-6">About Us</h1>
          <p class="text-lg text-gray-300 max-w-2xl mx-auto">
            We simplify bookings by giving you a reliable, fast, and secure platform — all in one place.
          </p>
        </div>
      </div>

      <!-- Mission Section -->
      <div class="py-20">
        <div class="max-w-6xl mx-auto px-6">
          <div class="text-center mb-16">
            <h2 class="text-3xl font-bold mb-4">Our Mission</h2>
            <p class="text-gray-400 max-w-3xl mx-auto">
              To redefine the way people book services by combining simplicity, speed, and trust.
            </p>
          </div>

          <div class="grid md:grid-cols-3 gap-12">
            <div class="text-center">
              <div class="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6">
                <span class="text-2xl">⚡</span>
              </div>
              <h3 class="text-xl font-semibold mb-2">Fast & Simple</h3>
              <p class="text-gray-400">Book services in just a few clicks — no hassle, no delays.</p>
            </div>

            <div class="text-center">
              <div class="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6">
                <span class="text-2xl">🔒</span>
              </div>
              <h3 class="text-xl font-semibold mb-2">Secure & Reliable</h3>
              <p class="text-gray-400">Your data is protected with enterprise-grade security.</p>
            </div>

            <div class="text-center">
              <div class="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6">
                <span class="text-2xl">🤝</span>
              </div>
              <h3 class="text-xl font-semibold mb-2">Customer First</h3>
              <p class="text-gray-400">We listen, adapt, and deliver personalized support 24/7.</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Stats Section -->
      <div class="py-20 bg-gray-900">
        <div class="max-w-6xl mx-auto px-6">
          <div class="text-center mb-12">
            <h2 class="text-3xl font-bold mb-4">Our Impact</h2>
          </div>

          <div class="grid md:grid-cols-4 gap-10 text-center">
            <div>
              <div class="text-4xl font-extrabold text-white mb-2">50K+</div>
              <div class="text-gray-400">Happy Customers</div>
            </div>
            <div>
              <div class="text-4xl font-extrabold text-white mb-2">100K+</div>
              <div class="text-gray-400">Bookings Completed</div>
            </div>
            <div>
              <div class="text-4xl font-extrabold text-white mb-2">500+</div>
              <div class="text-gray-400">Trusted Partners</div>
            </div>
            <div>
              <div class="text-4xl font-extrabold text-white mb-2">25</div>
              <div class="text-gray-400">Cities Served</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Call to Action -->
      <div class="py-20 bg-black text-center">
        <h2 class="text-3xl font-bold mb-4">Ready to Experience Seamless Booking?</h2>
        <p class="text-gray-400 mb-8">Join thousands who trust our platform every day.</p>
        <div class="space-x-4">
          <button class="bg-white text-black px-8 py-3 rounded-lg font-semibold hover:bg-gray-200 transition">
            Get Started
          </button>
          <button class="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-black transition">
            Contact Us
          </button>
        </div>
      </div>
    </div>
  `
})
export class AboutComponent {}