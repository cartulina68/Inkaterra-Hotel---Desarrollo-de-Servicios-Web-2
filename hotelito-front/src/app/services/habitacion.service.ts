import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

export interface Habitacion {
  id?: number;
  numerohabitacion: string;
  tipo: string;
  preciopornoche: number;
  estado: string;
  descripcion?: string;
  imagen?: string;
}

@Injectable({
  providedIn: 'root'
})
export class HabitacionService {
  private apiUrl = 'http://localhost:8091/habitaciones';

  constructor(private http: HttpClient) {}

  list(): Observable<Habitacion[]> {
    return this.http.get<any>(this.apiUrl).pipe(
      map(res => res.data || []),
      catchError(err => throwError(() => err))
    );
  }

  find(id: number): Observable<Habitacion> {
    return this.http.get<any>(`${this.apiUrl}/${id}`).pipe(
      map(res => res.data),
      catchError(err => throwError(() => err))
    );
  }

  create(habitacion: Habitacion): Observable<any> {
    return this.http.post<any>(this.apiUrl, habitacion).pipe(
      map(res => res.data),
      catchError(err => throwError(() => err))
    );
  }

  update(id: number, habitacion: Habitacion): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, habitacion).pipe(
      map(res => res.data),
      catchError(err => throwError(() => err))
    );
  }

  delete(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`).pipe(
      map(res => res.data),
      catchError(err => throwError(() => err))
    );
  }

  uploadImage(file: File): Observable<string> {
    const formData = new FormData();
    formData.append('file', file);

    return this.http.post<any>(`${this.apiUrl}/upload`, formData).pipe(
      map(res => res.data as string),
      catchError(err => throwError(() => err))
    );
  }
}
