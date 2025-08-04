// src/app/services/auth.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private baseUrl = 'http://localhost:8000/api/auth'; // URL do seu backend Laravel

  constructor(private http: HttpClient) { }

  /**
   * Envia os dados de registo para a API.
   * @param data Dados do formulário de registo.
   * @returns Observable com a resposta da API.
   */
  register(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/register`, data);
  }

  /**
   * Envia as credenciais de login para a API e armazena o token.
   * @param credentials Credenciais do utilizador.
   * @returns Observable com o token JWT.
   */
  login(credentials: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/login`, credentials).pipe(
      tap((response: any) => {
        if (response.access_token) {
          localStorage.setItem('access_token', response.access_token);
        }
      })
    );
  }

  /**
   * Remove o token da sessão do browser.
   */
  logout() {
    localStorage.removeItem('access_token');
  }

  /**
   * Verifica se o utilizador está autenticado.
   * @returns Verdadeiro se existir um token, caso contrário, falso.
   */
  isLoggedIn(): boolean {
    return !!localStorage.getItem('access_token');
  }

  /**
   * Obtém o token de acesso.
   * @returns O token de acesso ou null.
   */
  getToken(): string | null {
    return localStorage.getItem('access_token');
  }

  /**
   * Obtém os dados do utilizador autenticado a partir da API.
   * @returns Observable com os dados do utilizador.
   */
  getAuthenticatedUser(): Observable<any> {
    const token = this.getToken();
    if (!token) {
      // Se não houver token, retorna um erro ou um observable vazio
      return new Observable(observer => {
        observer.error('Token não encontrado.');
        observer.complete();
      });
    }

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    return this.http.get(`${this.baseUrl}/paroquia/me`, { headers });
  }
}
