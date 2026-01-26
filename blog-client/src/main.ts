import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { provideRouter } from '@angular/router';
import { routes } from './app/app-routing.module'; // Your routes file

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes) // This initializes the router service
  ]
}).catch(err => console.error(err));