import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ClienteService {
  // Puerto del microservicio REST expuesto
  private apiUrl = 'http://localhost:8060/cliente';

  constructor(private http: HttpClient) {}

  // 🔹 Listar todos los clientes
  list(): Observable<any[]> {
    return this.http.get<any>(`${this.apiUrl}/list`).pipe(
      map(res => res.data || res),
      catchError(err => throwError(() => err))
    );
  }

  // 🔹 Buscar cliente por ID
  find(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/find/${id}`).pipe(
      map(res => res.data || res),
      catchError(err => throwError(() => err))
    );
  }

  // 🔹 Crear nuevo cliente
  create(cliente: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/create`, cliente).pipe(
      map(res => res.data || res),
      catchError(err => throwError(() => err))
    );
  }

  // 🔹 Actualizar cliente existente
  update(cliente: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/update`, cliente).pipe(
      map(res => res.data || res),
      catchError(err => throwError(() => err))
    );
  }

  // 🔹 Eliminar cliente por ID
delete(id: number): Observable<any> {
  if (!id) {
    return throwError(() => new Error('ID de cliente inválido'));
  }
  return this.http.delete<any>(`${this.apiUrl}/delete/${id}`).pipe(
    catchError(err => throwError(() => err))
  );
}


}
