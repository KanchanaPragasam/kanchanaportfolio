import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from './button/button.component';
import { IconComponent } from './icon/icon.component';
import { ScrollTopComponent } from './scroll-top/scroll-top.component';



@NgModule({
  declarations: [
    ButtonComponent,
    IconComponent,
    ScrollTopComponent
  ],
  imports: [
    CommonModule
  ],
  exports: [
    ButtonComponent,
    IconComponent,
    ScrollTopComponent
  ]
})
export class SharedModule { }
