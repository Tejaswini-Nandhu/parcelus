import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen bg-black py-12">
      <div class="max-w-6xl mx-auto px-6 lg:px-8">
        <h1 class="text-4xl font-bold text-white mb-10 text-center tracking-wide">
          Contact Us
        </h1>

        <div class="grid md:grid-cols-2 gap-10">
          <!-- Contact Form -->
          <div class="bg-zinc-900 border border-zinc-800 rounded-2xl shadow-lg p-8">
            <h2 class="text-2xl font-semibold text-white mb-6">Send us a Message</h2>

            <form class="space-y-6">
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                <input type="text" placeholder="Your full name"
                       class="w-full px-4 py-3 bg-black border border-zinc-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-white transition">
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Email</label>
                <input type="email" placeholder="your.email@example.com"
                       class="w-full px-4 py-3 bg-black border border-zinc-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-white transition">
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Phone Number</label>
                <input type="tel" placeholder="+1 (555) 123-4567"
                       class="w-full px-4 py-3 bg-black border border-zinc-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-white transition">
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Subject</label>
                <select class="w-full px-4 py-3 bg-black border border-zinc-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-white transition">
                  <option value="">Select a subject</option>
                  <option value="booking">Booking Inquiry</option>
                  <option value="support">Technical Support</option>
                  <option value="complaint">Complaint</option>
                  <option value="feedback">Feedback</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Message</label>
                <textarea rows="5" placeholder="Please describe your inquiry or concern..."
                          class="w-full px-4 py-3 bg-black border border-zinc-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-white transition"></textarea>
              </div>

              <button type="submit"
                      class="w-full px-6 py-3 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition">
                Send Message
              </button>
            </form>
          </div>

          <!-- Contact Information -->
          <div class="space-y-8">
            <!-- Contact Details -->
            <div class="bg-zinc-900 border border-zinc-800 rounded-2xl shadow-lg p-8">
              <h2 class="text-2xl font-semibold text-white mb-6">Get in Touch</h2>

              <div class="space-y-5 text-gray-300">
                <div>
                  <h3 class="font-medium text-white">Address</h3>
                  <p>123 Main Street, Suite 100<br>New York, NY 10001</p>
                </div>

                <div>
                  <h3 class="font-medium text-white">Phone</h3>
                  <p>+1 (555) 123-4567</p>
                </div>

                <div>
                  <h3 class="font-medium text-white">Email</h3>
                  <p>support@bookingapp.com</p>
                </div>
              </div>
            </div>

            <!-- Business Hours -->
            <div class="bg-zinc-900 border border-zinc-800 rounded-2xl shadow-lg p-8">
              <h2 class="text-2xl font-semibold text-white mb-6">Business Hours</h2>

              <div class="space-y-3 text-gray-300">
                <div class="flex justify-between">
                  <span>Monday - Friday</span>
                  <span class="text-white">9:00 AM - 6:00 PM</span>
                </div>
                <div class="flex justify-between">
                  <span>Saturday</span>
                  <span class="text-white">10:00 AM - 4:00 PM</span>
                </div>
                <div class="flex justify-between">
                  <span>Sunday</span>
                  <span class="text-white">Closed</span>
                </div>
              </div>
            </div>

            <!-- Emergency Contact -->
            <div class="bg-black border border-red-600 rounded-2xl p-6">
              <h3 class="font-medium text-red-500 mb-3">Emergency Support</h3>
              <p class="text-gray-300 text-sm mb-2">For urgent matters outside business hours:</p>
              <p class="text-red-400 font-semibold">+1 (555) 999-HELP</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ContactComponent { }
