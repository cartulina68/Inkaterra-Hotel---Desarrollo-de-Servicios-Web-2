import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-presentacion-i',
  standalone: true, // asegurarte que es standalone
  imports: [CommonModule, RouterModule], // ✅ IMPORTAR RouterModule
  templateUrl: './presentacion-i.component.html',
  styleUrls: ['./presentacion-i.component.css']
})
export class PresentacionIComponent { }
