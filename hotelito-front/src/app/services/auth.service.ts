import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8092/usuario';

  // 🔹 Usuario actual con BehaviorSubject
  private usuarioSubject = new BehaviorSubject<any>(this.getCurrentUser());
  usuario$ = this.usuarioSubject.asObservable();

  constructor(private http: HttpClient) {}

  login(email: string, password: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, { email, password }).pipe(
      map((res: any) => {
        if (!res.success || !res.data) {
          throw new Error(res.mensaje || 'Credenciales incorrectas');
        }

        const user = res.data;
        user.role = user.email.endsWith('@admin.com') ? 'admin' : 'user';

        localStorage.setItem('user', JSON.stringify(user));
        this.usuarioSubject.next(user); // 🔹 Avisar a todos los suscriptores

        return user;
      })
    );
  }

  register(name: string, email: string, password: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/create`, { name, email, password });
  }

  logout(): void {
    localStorage.removeItem('user');
    this.usuarioSubject.next(null); // 🔹 Avisar que no hay usuario
  }

  getCurrentUser(): any {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  isLoggedIn(): boolean {
    return !!this.getCurrentUser();
  }

  getUserRole(): string {
    const user = this.getCurrentUser();
    return user ? user.role : '';
  }
}
