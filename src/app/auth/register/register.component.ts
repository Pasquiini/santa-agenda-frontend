// src/app/auth/register/register.component.ts
import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
standalone: true,
imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  registerForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService, // Injetar o serviço
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      paroquia_nome: ['', Validators.required],
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      password_confirmation: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.registerForm.valid) {
      this.authService.register(this.registerForm.value).subscribe({
        next: (response) => {
          console.log('Registo bem-sucedido', response);
          this.router.navigate(['/auth/login']); // Redirecionar para o login
        },
        error: (error) => {
          console.error('Erro no registo', error);
          // Lidar com o erro
        }
      });
    }
  }
}
