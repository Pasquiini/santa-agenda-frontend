// src/app/paroquia/eventos/eventos.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // Módulo para usar diretivas como ngFor
import { RouterLink } from '@angular/router'; // Para navegação
import { HttpClient } from '@angular/common/http'; // Para fazer chamadas HTTP
import { AuthService } from '../../services/auth.service'; // Serviço de autenticação

@Component({
  selector: 'app-eventos',
  standalone: true,
  imports: [CommonModule], // Adicionar os módulos necessários
  templateUrl: './eventos.component.html',
  styleUrl: './eventos.component.css'
})
export class EventosComponent implements OnInit {
  eventos: any[] = [];
  isLoading = true;
  errorMessage: string | null = null;
  private apiUrl = 'http://localhost:8000/api/eventos';

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.getEventos();
  }

  getEventos(): void {
    const token = this.authService.getToken();
    if (!token) {
      this.errorMessage = 'Utilizador não autenticado.';
      this.isLoading = false;
      return;
    }

    const headers = { 'Authorization': `Bearer ${token}` };

    this.http.get<any[]>(this.apiUrl, { headers }).subscribe({
      next: (data) => {
        this.eventos = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erro ao buscar eventos:', err);
        this.errorMessage = 'Não foi possível carregar os eventos. Tente novamente.';
        this.isLoading = false;
      }
    });
  }

  // Futuramente, adicionaremos os métodos para criar, editar e excluir
  // Por agora, este método apenas demonstra a funcionalidade básica.
}
