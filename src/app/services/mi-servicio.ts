import { Injectable } from '@angular/core';
import { Usuario } from '../models/usuario';
import { HttpClient, HttpErrorResponse, HttpResponse } from '@angular/common/http';
import { environment } from '../../environments/environment.development';
import { catchError, tap, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MiServicio {
  
  private apiUrl = environment.apiUrl;

  private usuarios : Usuario[] = []

  constructor(private http: HttpClient) {}

  getUsuarios() {
    return this.http.get<Usuario[]>(`${this.apiUrl}/users`).pipe(
      tap(usuarios => this.usuarios = usuarios),
      catchError((error: HttpErrorResponse) => {
          
        let mensaje = 'Error desconocido';
        
        switch (error.status) {
          case 0:
            mensaje = 'Conexión fallida.';
            break;
          case 404:
            mensaje = 'Recurso no encontrado.';
            break;
          case 500:
            mensaje = 'Error interno del servidor.';
            break;
        }

        return throwError(() => mensaje);

      })
    )
  }

  getUsuarioById(id: number | null): Usuario | undefined {
      return this.usuarios.find(u => u.id === id);
  }
}
