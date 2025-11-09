import { Component, OnInit } from '@angular/core';

interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
}

@Component({
  selector: 'app-experience',
  standalone: false,
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss'
})
export class ExperienceComponent implements OnInit {
  experiences: Experience[] = [
    {
      role: 'Frontend Developer',
      company: 'ABC Technologies',
      period: 'Jan 2022 - Present',
      description: 'Developed responsive Angular applications with modern UI/UX design.'
    },
    {
      role: 'UI Developer Intern',
      company: 'XYZ Solutions',
      period: 'Jun 2021 - Dec 2021',
      description: 'Assisted in building reusable UI components and improving website performance.'
    }
  ];

  constructor() {}

  ngOnInit(): void {}
}
