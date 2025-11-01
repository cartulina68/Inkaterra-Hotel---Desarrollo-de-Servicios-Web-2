import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ReservaService {
  private apiUrl = 'http://localhost:8060/reserva';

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

  create(reserva: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/create`, reserva).pipe(
      map(res => res.data || res),
      catchError(err => throwError(() => err))
    );
  }

  update(reserva: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/update`, reserva).pipe(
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
