import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {
  private apiUrl = 'http://localhost:8092/usuario';

  constructor(private http: HttpClient) {}

  list(): Observable<any[]> {
    return this.http.get<any>(`${this.apiUrl}/list`).pipe(
      map(res => res.data || res),
      catchError(err => throwError(() => err))
    );
  }

  find(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/find/${id}`).pipe(
      map(res => res.data || res),
      catchError(err => throwError(() => err))
    );
  }

  create(usuario: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/create`, usuario).pipe(
      map(res => res.data || res),
      catchError(err => throwError(() => err))
    );
  }

  update(usuario: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/update`, usuario).pipe(
      map(res => res.data || res),
      catchError(err => throwError(() => err))
    );
  }

  delete(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/delete/${id}`).pipe(
      map(res => res.data || res),
      catchError(err => throwError(() => err))
    );
  }
}
