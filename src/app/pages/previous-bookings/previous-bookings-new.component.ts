// import { Component, signal, OnInit } from '@angular/core';

// @Component({
//   selector: 'app-previous-bookings',
//   standalone: true,
//   imports: [],
//   template: `
//     <div class="min-h-screen bg-black text-white py-12">
//       <div class="max-w-6xl mx-auto px-6 lg:px-8">
//         <!-- Page Title -->
//         <h1 class="text-4xl md:text-5xl font-extrabold mb-12 text-center tracking-tight">
//           Previous Bookings
//         </h1>

//         <!-- Filter Bar -->
//         <div class="bg-gray-900 border border-gray-700 rounded-2xl p-6 mb-12 shadow-lg">
//           <div class="flex flex-wrap gap-4 items-center justify-between">
//             <select class="px-5 py-2.5 bg-black border border-gray-600 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-white transition">
//               <option value="">All Delivery Types</option>
//               <option value="Standard">Standard</option>
//               <option value="Express">Express</option>
//               <option value="Overnight">Overnight</option>
//               <option value="Same Day">Same Day</option>
//             </select>
            
//             <select class="px-5 py-2.5 bg-black border border-gray-600 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-white transition">
//               <option value="">All Status</option>
//               <option value="Confirmed">Confirmed</option>
//               <option value="Picked Up">Picked Up</option>
//               <option value="In Transit">In Transit</option>
//               <option value="Delivered">Delivered</option>
//               <option value="Cancelled">Cancelled</option>
//             </select>
            
//             <input type="date" class="px-5 py-2.5 bg-black border border-gray-600 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-white transition">
            
//             <div class="flex gap-3">
//               <button class="px-6 py-2.5 rounded-full font-semibold text-sm bg-white text-black hover:bg-gray-200 transition transform hover:scale-105">
//                 Apply Filters
//               </button>
//               <button 
//                 (click)="refreshBookings()"
//                 class="px-6 py-2.5 rounded-full font-semibold text-sm border border-white text-white hover:bg-white hover:text-black transition transform hover:scale-105">
//                 Refresh
//               </button>
//             </div>
//           </div>
//         </div>

//         <!-- Bookings List -->
//         <div class="space-y-8">
//           @for (booking of previousBookings(); track booking.bookingId) {
//             <div class="bg-gray-900 border border-gray-700 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition hover:scale-[1.01]">
//               <div class="grid lg:grid-cols-3 gap-10">
                
//                 <!-- Left Column -->
//                 <div class="lg:col-span-2">
//                   <div class="flex items-center gap-3 mb-6">
//                     <h3 class="text-2xl font-bold">Parcel Delivery</h3>
//                     <span [class]="getStatusClass(booking.status)" class="px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wide">
//                       {{ booking.status }}
//                     </span>
//                   </div>
                  
//                   <div class="grid md:grid-cols-2 gap-6 text-gray-300">
//                     <!-- Booking Info -->
//                     <div>
//                       <h4 class="font-semibold mb-3 text-white">Booking Information</h4>
//                       <p><strong>ID:</strong> {{ booking.bookingId }}</p>
//                       <p><strong>Date:</strong> {{ formatDate(booking.bookingDate) }}</p>
//                       <p><strong>Type:</strong> {{ booking.parcel_delivery_type }}</p>
//                       <p><strong>Weight:</strong> {{ booking.parcel_weight_grams / 1000 }} kg</p>
//                     </div>

//                     <!-- Receiver Info -->
//                     <div>
//                       <h4 class="font-semibold mb-3 text-white">Receiver Details</h4>
//                       <p><strong>Name:</strong> {{ booking.receiver_name }}</p>
//                       <p><strong>Phone:</strong> {{ booking.receiver_phone_number }}</p>
//                       <p><strong>PIN:</strong> {{ booking.receiver_pin }}</p>
//                     </div>
//                   </div>

//                   <!-- Address & Content -->
//                   <div class="mt-6 text-gray-300">
//                     <p><strong>Address:</strong> {{ booking.receiverAddress }}</p>
//                     <p><strong>Content:</strong> {{ booking.parcel_content_desc }}</p>
//                     <p><strong>Packing:</strong> {{ booking.parcel_packing_preference }}</p>
//                   </div>

//                   <!-- Timing -->
//                   <div class="mt-6 grid md:grid-cols-2 gap-6 text-gray-300">
//                     <p><strong>Pickup:</strong> {{ formatDateTime(booking.parcel_pickup_time) }}</p>
//                     <p><strong>Expected Delivery:</strong> {{ formatDateTime(booking.parcel_drop_time) }}</p>
//                   </div>
//                 </div>
                
//                 <!-- Right Column -->
//                 <div>
//                   <div class="bg-black border border-gray-700 rounded-2xl p-6 mb-6 text-center">
//                     <h4 class="font-semibold mb-2">Service Cost</h4>
//                     <p class="text-3xl font-extrabold text-white">₹{{ booking.serviceCost }}</p>
//                   </div>

//                   <div class="space-y-3">
//                     <button class="w-full px-5 py-2.5 rounded-full bg-white text-black font-semibold hover:bg-gray-200 transition transform hover:scale-105">
//                       View Details
//                     </button>
//                     <button class="w-full px-5 py-2.5 rounded-full border border-white text-white font-semibold hover:bg-white hover:text-black transition transform hover:scale-105">
//                       Track Package
//                     </button>
//                     @if (booking.status === 'Delivered') {
//                       <button class="w-full px-5 py-2.5 rounded-full bg-white text-black font-semibold hover:bg-gray-200 transition transform hover:scale-105">
//                         Rebook Similar
//                       </button>
//                       <button class="w-full px-5 py-2.5 rounded-full border border-white text-white font-semibold hover:bg-white hover:text-black transition transform hover:scale-105">
//                         Rate Service
//                       </button>
//                     }
//                     @if (booking.status === 'Confirmed') {
//                       <button class="w-full px-5 py-2.5 rounded-full bg-red-600 text-white font-semibold hover:bg-red-700 transition transform hover:scale-105">
//                         Cancel Booking
//                       </button>
//                     }
//                   </div>
//                 </div>
//               </div>
//             </div>
//           } @empty {
//             <div class="text-center py-20">
//               <div class="w-24 h-24 bg-gray-900 border border-gray-700 rounded-full flex items-center justify-center mx-auto mb-6">
//                 <svg class="w-12 h-12 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path>
//                 </svg>
//               </div>
//               <h3 class="text-xl font-bold mb-3">No bookings found</h3>
//               <p class="text-gray-400">You haven't made any bookings yet.</p>
//               <button 
//                 onclick="window.location.href='/booking'"
//                 class="mt-8 px-8 py-3 rounded-full bg-white text-black font-semibold hover:bg-gray-200 transition transform hover:scale-105">
//                 Create Your First Booking
//               </button>
//             </div>
//           }
//         </div>
//       </div>
//     </div>
//   `
// })
// export class PreviousBookingsComponent implements OnInit {
//   previousBookings = signal<any[]>([]);

//   ngOnInit() {
//     this.loadBookings();
//   }

//   loadBookings() {
//     const bookings = JSON.parse(localStorage.getItem('userBookings') || '[]');
//     this.previousBookings.set(bookings);
//   }

//   refreshBookings() {
//     this.loadBookings();
//   }

//   formatDate(dateString: string): string {
//     const date = new Date(dateString);
//     return date.toLocaleDateString('en-US', {
//       year: 'numeric',
//       month: 'short',
//       day: 'numeric'
//     });
//   }

//   formatDateTime(dateTimeString: string): string {
//     const date = new Date(dateTimeString);
//     return date.toLocaleDateString('en-US', {
//       month: 'short',
//       day: 'numeric',
//       hour: '2-digit',
//       minute: '2-digit'
//     });
//   }

//   getStatusClass(status: string): string {
//     switch (status) {
//       case 'Delivered':
//         return 'bg-green-800 text-green-200';
//       case 'Cancelled':
//         return 'bg-red-800 text-red-200';
//       case 'Confirmed':
//         return 'bg-blue-800 text-blue-200';
//       case 'Picked Up':
//         return 'bg-yellow-700 text-yellow-200';
//       case 'In Transit':
//         return 'bg-purple-800 text-purple-200';
//       default:
//         return 'bg-gray-700 text-gray-300';
//     }
//   }
// }
