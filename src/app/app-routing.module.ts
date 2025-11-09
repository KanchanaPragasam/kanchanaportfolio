import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { HeroComponent } from './features/hero/hero.component';
import { AboutComponent } from './features/about/about.component';
import { SkillsComponent } from './features/skills/skills.component';
import { ProjectsComponent } from './features/projects/projects.component';
import { ExperienceComponent } from './features/experience/experience.component';
import { ContactComponent } from './features/contact/contact.component';



 
const routes: Routes = [
  { path: '', component: HeroComponent },
  { path: 'hero', component:HeroComponent},
  { path: 'about',component:AboutComponent  },
  { path: 'skills',component:SkillsComponent },
  { path: 'projects',component:ProjectsComponent  },
  { path: 'experience', component:ExperienceComponent},
  { path: 'contact',component:ContactComponent  },
  { path: '**', redirectTo: '' },
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
