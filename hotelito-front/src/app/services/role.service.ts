import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class RoleService {
  private apiUrl = 'http://localhost:8092/role';

  constructor(private http: HttpClient) {}

  list(): Observable<any[]> {
    return this.http.get<any>(`${this.apiUrl}/list`).pipe(
      map(res => res.data || res),
      catchError(err => throwError(() => err))
    );
  }

  create(role: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/create`, role).pipe(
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
