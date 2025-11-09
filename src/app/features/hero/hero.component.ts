import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: false,
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss'
})
export class HeroComponent {
  scrollToSection(id: string) {
    const element = document.getElementById(id);
    if(element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

 name = 'Kanchana';
  role = 'Frontend Developer';
  description = 'I design and develop elegant, scalable web experiences using Angular and modern UI techniques.';
}
