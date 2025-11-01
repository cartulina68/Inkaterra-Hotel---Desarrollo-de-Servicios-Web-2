import { Component } from '@angular/core';
import { BannerIComponent } from './banner-i/banner-i.component';
import { PresentacionIComponent } from './presentacion-i/presentacion-i.component';
import { SearchFormComponent } from './search-form/search-form.component';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.css'],
  standalone: true,
  imports: [BannerIComponent, PresentacionIComponent, SearchFormComponent]
})
export class InicioComponent { }
