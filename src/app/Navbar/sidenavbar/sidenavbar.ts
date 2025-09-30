import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidenavbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidenavbar.html',
  styleUrl: './sidenavbar.css'
})
export class Sidenavbar implements OnInit {
  // This should be dynamically determined from your authentication service
  userRole: 'customer' | 'provider' = 'customer';

  customerMenu = [
    { icon: 'ri-home-4-line', text: 'Dashboard', route: '/customer/home' },
    { icon: 'ri-search-line', text: 'Browse Services', route: '/customer/explore' },
    { icon: 'ri-calendar-check-line', text: 'My Bookings', route: '/customer/bookings' },
    { icon: 'ri-message-2-line', text: 'Messages', route: '/customer/messages' },
    { icon: 'ri-heart-line', text: 'Favorites', route: '/customer/favorites' },
    { icon: 'ri-bank-card-line', text: 'Payments', route: '/customer/payments' },
    { icon: 'ri-user-settings-line', text: 'Profile', route: '/customer/profile' },
    { icon: 'ri-question-line', text: 'Support', route: '/customer/support' },
    { icon: 'ri-logout-box-r-line', text: 'Logout', route: '/logout' }
  ];

  providerMenu = [
    { icon: 'ri-home-4-line', text: 'Dashboard', route: '/provider/home' },
    { icon: 'ri-tools-line', text: 'My Services', route: '/provider/services' },
    { icon: 'ri-calendar-todo-line', text: 'Bookings', route: '/provider/bookings' },
    { icon: 'ri-message-2-line', text: 'Messages', route: '/provider/messages' },
    { icon: 'ri-wallet-3-line', text: 'Earnings', route: '/provider/earnings' },
    { icon: 'ri-user-settings-line', text: 'Profile', route: '/provider/profile' },
    { icon: 'ri-question-line', text: 'Support', route: '/provider/support' },
    { icon: 'ri-logout-box-r-line', text: 'Logout', route: '/logout' }
  ];

  constructor() { }

  ngOnInit(): void {
    // In a real application, you would get the user's role from a service
    // For example:
    // this.authService.getUserRole().subscribe(role => this.userRole = role);
  }
}
