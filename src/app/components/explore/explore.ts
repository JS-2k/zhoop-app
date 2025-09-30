import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-explore',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './explore.html',
  styleUrl: './explore.css'
})
export class Explore {
  categories = [
    { name: 'Teaching', icon: 'ri-book-open-line', imageUrl: 'https://images.unsplash.com/photo-1532618793091-ec5fe9635fbd?q=80&w=800&auto=format&fit=crop' },
    { name: 'Business Advisor', icon: 'ri-briefcase-4-line', imageUrl: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=800&auto=format&fit=crop' },
    { name: 'Photographer', icon: 'ri-camera-line', imageUrl: 'https://images.unsplash.com/photo-1505238680356-667803448bb6?q=80&w=800&auto=format&fit=crop' },
    { name: 'Event Manager', icon: 'ri-calendar-event-line', imageUrl: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=800&auto=format&fit=crop' },
    { name: 'Fitness Coach', icon: 'ri-run-line', imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=800&auto=format&fit=crop' },
    { name: 'Software Developer', icon: 'ri-code-s-slash-line', imageUrl: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=800&auto=format&fit=crop' },
    { name: 'Graphic Designer', icon: 'ri-pencil-ruler-2-line', imageUrl: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=800&auto=format&fit=crop' },
    { name: 'Music Teacher', icon: 'ri-music-2-line', imageUrl: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=800&auto=format&fit=crop' },
  ];
}
