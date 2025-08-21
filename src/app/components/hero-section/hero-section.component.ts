import { Component } from '@angular/core';
import { RoundedButtonComponent } from "./rounded-button/rounded-button.component";

@Component({
  selector: 'hero-section',
  imports: [RoundedButtonComponent],
  templateUrl: './hero-section.component.html',
  styleUrl: './hero-section.component.css',
})
export class HeroSectionComponent { }
