import { Component, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Sidenavbar } from './Navbar/sidenavbar/sidenavbar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule, Sidenavbar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('zhoop-app');
}
