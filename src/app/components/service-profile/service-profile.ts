import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Observable, of } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';

// In a real app, this data would likely come from a dedicated service.
const allProviders = [
    { id: 1, name: 'Jane Doe', category: 'photographer', rating: 4.8, reviews: 120, image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop', specialty: 'Wedding & Events', about: 'Specializing in capturing beautiful moments at weddings and corporate events. With over 10 years of experience, I bring a creative and professional touch to every occasion.', posts: [{title: 'Recent Wedding Shoot', content: 'Had a wonderful time capturing moments at the beautiful beach wedding.'}], updates: [{content: 'Now booking for the next season.'}] },
    { id: 2, name: 'John Smith', category: 'photographer', rating: 4.9, reviews: 95, image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop', specialty: 'Portraits & Headshots', about: 'Expert in professional portraits and headshots for actors, models, and corporate clients. My goal is to make you look your best.', posts: [], updates: [] },
    { id: 3, name: 'Emily White', category: 'event-manager', rating: 5.0, reviews: 210, image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400&auto=format&fit=crop', specialty: 'Corporate Events', about: 'Seamless event management for corporate functions, conferences, and product launches. Let me handle the details so you can focus on your guests.', posts: [{title: 'Tech Conference 2024', content: 'Successfully managed a 3-day tech conference with over 5000 attendees.'}], updates: [] },
    { id: 4, name: 'Michael Brown', category: 'business-advisor', rating: 4.7, reviews: 88, image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop', specialty: 'Startup Funding', about: 'Helping startups navigate the complex world of venture capital and angel investing. Proven track record of securing funding.', posts: [], updates: [{content: 'Hosted a successful pitch workshop last week.'}] },
    { id: 5, name: 'Sarah Green', category: 'teaching', rating: 4.9, reviews: 150, image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&auto=format&fit=crop', specialty: 'Mathematics Tutor', about: 'Passionate and patient mathematics tutor for all levels, from elementary to college. Making math understandable and fun!', posts: [], updates: [] },
    { id: 6, name: 'David Lee', category: 'teaching', rating: 4.6, reviews: 75, image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&auto=format&fit=crop', specialty: 'Physics & Chemistry', about: 'Experienced high school and college tutor for Physics and Chemistry. I break down complex topics into easy-to-understand concepts.', posts: [], updates: [] },
    { id: 7, name: 'Laura Chen', category: 'photographer', rating: 4.7, reviews: 110, image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop', specialty: 'Product Photography', about: 'High-quality product photography that makes your items stand out. Perfect for e-commerce stores and marketing campaigns.', posts: [{title: 'New E-commerce Project', content: 'Just wrapped up a shoot for a new line of handcrafted jewelry.'}], updates: [] },
];

@Component({
  selector: 'app-service-profile',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './service-profile.html',
  styleUrls: ['./service-profile.css']
})
export class ServiceProfileComponent implements OnInit {
  provider$!: Observable<any | undefined>;
  activeTab: 'about' | 'reviews' | 'posts' | 'updates' = 'about';

  constructor(private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.provider$ = this.route.paramMap.pipe(
      switchMap(params => {
        const providerId = params.get('id');
        if (!providerId) {
          return of(undefined);
        }
        const provider = allProviders.find(p => p.id === +providerId);
        return of(provider);
      })
    );
  }

  selectTab(tab: 'about' | 'reviews' | 'posts' | 'updates'): void {
    this.activeTab = tab;
  }

  formatCategoryName(name: string | null): string {
    if (!name) return '';
    return name.replace(/-/g, ' ').replace(/\b\w/g, char => char.toUpperCase());
  }
}