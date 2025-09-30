import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-services-detailed',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './services-detailed.html',
  styleUrls: ['./services-detailed.css']
})
export class ServicesDetailed implements OnInit {
  category$!: Observable<string | null>;
  providers$!: Observable<any[] | null>;

  allProviders = [
    { id: 1, name: 'Jane Doe', category: 'photographer', rating: 4.8, reviews: 120, image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop', specialty: 'Wedding & Events' },
    { id: 2, name: 'John Smith', category: 'photographer', rating: 4.9, reviews: 95, image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop', specialty: 'Portraits & Headshots' },
    { id: 3, name: 'Emily White', category: 'event-manager', rating: 5.0, reviews: 210, image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400&auto=format&fit=crop', specialty: 'Corporate Events' },
    { id: 4, name: 'Michael Brown', category: 'business-advisor', rating: 4.7, reviews: 88, image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop', specialty: 'Startup Funding' },
    { id: 5, name: 'Sarah Green', category: 'teaching', rating: 4.9, reviews: 150, image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&auto=format&fit=crop', specialty: 'Mathematics Tutor' },
    { id: 6, name: 'David Lee', category: 'teaching', rating: 4.6, reviews: 75, image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&auto=format&fit=crop', specialty: 'Physics & Chemistry' },
    { id: 7, name: 'Laura Chen', category: 'photographer', rating: 4.7, reviews: 110, image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop', specialty: 'Product Photography' },
  ];

  constructor(private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.category$ = this.route.paramMap.pipe(
      map(params => params.get('category'))
    );

    this.providers$ = this.category$.pipe(
      map(category => this.allProviders.filter(p => p.category === category))
    );
  }

  formatCategoryName(name: string | null): string {
    if (!name) return '';
    return name.replace(/-/g, ' ').replace(/\b\w/g, char => char.toUpperCase());
  }
}