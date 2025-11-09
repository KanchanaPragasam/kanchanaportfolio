import { Component, OnInit } from '@angular/core';
interface Skill {
  name: string;
  level: number; // percentage
  icon: string;  // e.g., 'fab fa-angular'
}

@Component({
  selector: 'app-skills',
  standalone: false,
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss'
})
export class SkillsComponent implements OnInit {

  skills: Skill[] = [
    { name: 'Angular', level: 90, icon: 'fab fa-angular' },
    { name: 'HTML & CSS', level: 95, icon: 'fab fa-html5' },
    { name: 'JavaScript', level: 90, icon: 'fab fa-js-square' },
    { name: 'TypeScript', level: 85, icon: 'fab fa-js' },
    { name: 'Sass/SCSS', level: 80, icon: 'fab fa-sass' },
    { name: 'Git & GitHub', level: 75, icon: 'fab fa-git-alt' }
  ];

  constructor() { }

  ngOnInit(): void {}
}