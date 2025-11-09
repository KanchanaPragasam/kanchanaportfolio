import { Component, OnInit } from '@angular/core';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  link?: string;
}

@Component({
  selector: 'app-projects',
  standalone: false,
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent implements OnInit {
  hovered: number | null = null;

  projects: Project[] = [
    {
      id: 1,
      title: 'Portfolio Website',
      description: 'Personal portfolio built with Angular & SCSS.',
      image: 'assets/images/projects/portfolio.jpg',
      link: '#'
    },
    {
      id: 2,
      title: 'E-commerce UI',
      description: 'Responsive e-commerce front-end design.',
      image: 'assets/images/projects/ecommerce.jpg',
      link: '#'
    },
    {
      id: 3,
      title: 'Dashboard App',
      description: 'Admin dashboard with charts and analytics.',
      image: 'assets/images/projects/dashboard.jpg',
      link: '#'
    }
  ];

  constructor() { }

  ngOnInit(): void {}

}
