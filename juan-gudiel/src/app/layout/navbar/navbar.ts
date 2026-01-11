import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MenubarModule } from 'primeng/menubar';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule, MenubarModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class Navbar {
  items = [
    { label: 'Inicio', routerLink: '/' },
    { label: 'Portafolio', routerLink: '/portfolio' },
    { label: 'Contacto', routerLink: '/contact' },
  ];
}
