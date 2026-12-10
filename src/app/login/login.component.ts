import { Component } from '@angular/core';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  /** Valores ligados aos campos do formulário com [(ngModel)]. */
  usuario: string = '';
  senha: string = '';

  /** Controla se a senha aparece ou fica oculta. */
  esconderSenha: boolean = true;

  /** Mensagem exibida abaixo do formulário. */
  mensagem: string = '';
  sucesso: boolean = false;

  alternarSenha(): void {
    this.esconderSenha = !this.esconderSenha;
  }

  /**
   * Por enquanto o login é apenas uma simulação no Front-End.
   * Nas próximas atividades ele será ligado à API (Back-End).
   */
  entrar(): void {
    if (this.usuario.trim() === '' || this.senha.trim() === '') {
      this.sucesso = false;
      this.mensagem = 'Preencha o usuário e a senha.';
      return;
    }

    if (this.senha.length < 6) {
      this.sucesso = false;
      this.mensagem = 'A senha deve ter pelo menos 6 caracteres.';
      return;
    }

    this.sucesso = true;
    this.mensagem = `Bem-vindo(a), ${this.usuario}!`;
  }
}
