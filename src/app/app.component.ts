import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeroSectionComponent } from "./components/hero-section/hero-section.component";
import { ServiceSectionComponent } from "./components/service-section/service-section.component";
import { BestSellerComponent } from "./components/bestseller-section/best-seller.component";
import { ContactusSectionComponent } from "./components/contactus-section/contactus-section.component";

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    HeroSectionComponent,
    ServiceSectionComponent,
    BestSellerComponent,
    ContactusSectionComponent
],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Sweet Dreams';
}
