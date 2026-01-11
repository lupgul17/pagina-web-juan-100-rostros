import { Component } from '@angular/core';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  imports: [CardModule, ButtonModule, RouterModule],
  templateUrl: './home.html',
})
export class Home{}
