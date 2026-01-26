import { Component } from '@angular/core';
import { Router, RouterOutlet, RouterModule } from '@angular/router'; // 1. Added RouterOutlet
import { AuthService } from './services/auth.service';
import { CommonModule } from '@angular/common'; // 2. Added for public/private logic in templates

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: true, // 3. Change this to true
  imports: [RouterOutlet, RouterModule, CommonModule] // 4. Add RouterOutlet here
})
export class AppComponent {
  title = 'blog-client';

  constructor(public auth: AuthService, private router: Router) {}

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}