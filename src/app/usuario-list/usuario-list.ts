import { ChangeDetectionStrategy, Component, ViewChild } from '@angular/core';
import { Usuario } from '../models/usuario';
import { MiServicio } from '../services/mi-servicio';
import { CommonModule } from '@angular/common';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Router } from '@angular/router';

@Component({
  selector: 'app-usuario-list',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './usuario-list.html',
  styleUrl: './usuario-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UsuarioList {

  mensajeError = '';
  displayedColumns = ['name', 'email', 'city']

  dataSource = new MatTableDataSource<Usuario>();
  cargando = true;

  usuarioSeleccionado: Usuario | null = null;

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(
    private miServicio: MiServicio,
    private router: Router
  ) { }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;

    this.miServicio.getUsuarios().subscribe({
      next: (usuarios) => {
        this.dataSource.data = usuarios;
        this.cargando = false;
      },
      error: (error) => {
        this.mensajeError = error;
        this.cargando = false;
      }
    });
  }

  irADetalle(id: number) {
    this.router.navigate(['/detalle-usuario', id]);
  }

  trackById(index: number, row: Usuario): number {
    return row.id;
  }

}
