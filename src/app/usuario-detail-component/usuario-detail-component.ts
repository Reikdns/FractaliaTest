import { Component, ChangeDetectorRef, ChangeDetectionStrategy } from '@angular/core';
import { Usuario } from '../models/usuario';
import { MiServicio } from '../services/mi-servicio';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';


@Component({
  selector: 'app-usuario-detail',
  standalone: true,
    imports: [
    MatCardModule,
    MatButtonModule,
    RouterModule
  ],
  templateUrl: './usuario-detail-component.html',
  styleUrl: './usuario-detail-component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UsuarioDetailComponent {

  usuario?: Usuario;
  usuarios : Usuario[] = []

  constructor(private miServicio: MiServicio, private route: ActivatedRoute, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    
    const idParam = this.route.snapshot.paramMap.get('id') ?? '0';

    if(this.usuarios.length == 0){
      this.miServicio.getUsuarios().subscribe({
        next: () => {
          this.usuario =  this.miServicio.getUsuarioById(Number.parseInt(idParam));
          this.cdr.detectChanges()
        }
      });
    }

    
  }
}