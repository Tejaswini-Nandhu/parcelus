import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tracking',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen bg-black text-white py-10">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <!-- Heading -->
        <h1 class="text-4xl font-extrabold tracking-wide mb-10 text-center">
          Track Your Booking
        </h1>
        
        <!-- Search Section -->
        <div class="bg-neutral-900 rounded-2xl shadow-xl p-6 mb-10 border border-neutral-700">
          <div class="flex flex-col md:flex-row gap-4">
            
            <!-- Booking ID Input -->
            <div class="flex-1">
              <label class="block text-sm font-medium text-gray-400 mb-2">Booking ID</label>
              <input type="text" placeholder="Enter your booking ID" 
                     class="w-full px-4 py-3 bg-black text-white border border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-white">
            </div>
            
            <!-- CTA Button -->
            <div class="flex items-end">
              <button class="px-8 py-3 bg-white text-black font-semibold rounded-xl shadow-md hover:bg-gray-200 hover:scale-105 transition-all duration-300">
                Track Booking
              </button>
            </div>
          </div>
        </div>

        <!-- Tracking Result -->
        <div class="bg-neutral-900 rounded-2xl shadow-lg p-6 border border-neutral-700">
          <h2 class="text-2xl font-bold mb-6 border-b border-neutral-700 pb-3">Booking Status</h2>
          
          <!-- Sample Tracking Timeline -->
          <div class="space-y-5">
            
            <!-- Step 1 -->
            <div class="flex justify-between items-center p-4 rounded-xl bg-neutral-800 border border-neutral-700">
              <div>
                <h3 class="font-semibold">Booking Confirmed</h3>
                <p class="text-sm text-gray-400">Your booking has been confirmed</p>
              </div>
              <div class="text-sm text-gray-400">Jan 15, 10:00 AM</div>
            </div>

            <!-- Step 2 -->
            <div class="flex justify-between items-center p-4 rounded-xl bg-neutral-800 border border-neutral-700">
              <div>
                <h3 class="font-semibold">Service Provider Assigned</h3>
                <p class="text-sm text-gray-400">Driver: John Doe - Contact: +1234567890</p>
              </div>
              <div class="text-sm text-gray-400">Jan 15, 10:15 AM</div>
            </div>

            <!-- Step 3 -->
            <div class="flex justify-between items-center p-4 rounded-xl bg-neutral-800 border border-neutral-700">
              <div>
                <h3 class="font-semibold">Service Started</h3>
                <p class="text-sm text-gray-400">Your service has started</p>
              </div>
              <div class="text-sm text-gray-400">Jan 15, 10:30 AM</div>
            </div>

            <!-- Step 4 -->
            <div class="flex justify-between items-center p-4 rounded-xl bg-neutral-900 border border-dashed border-gray-600 opacity-60">
              <div>
                <h3 class="font-semibold">Service Completed</h3>
                <p class="text-sm text-gray-400">Service pending completion</p>
              </div>
              <div class="text-sm text-gray-500">Pending</div>
            </div>

          </div>
        </div>
      </div>
    </div>
  `
})
export class TrackingComponent { }
