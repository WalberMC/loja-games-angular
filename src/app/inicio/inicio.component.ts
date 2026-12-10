import { Component, HostListener, OnInit } from '@angular/core';
import { Jogo } from '../models/jogo';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.css']
})
export class InicioComponent implements OnInit {

  /** Lista de jogos em promoção (objetos criados a partir da classe Jogo). */
  jogos: Jogo[] = [];

  /** Quantidade de colunas do mat-grid-list (muda conforme a largura da tela). */
  colunas: number = 3;

  ngOnInit(): void {
    this.jogos = [
      new Jogo(1, 'Neon Arcade', 'Coletânea de clássicos dos fliperamas com visual neon e modo multijogador local.', 300, './assets/img/jogo1.PNG', 10),
      new Jogo(2, 'Pixel Quest', 'Aventura de plataforma em pixel art: colete moedas, poções e estrelas em mais de 50 fases.', 200, './assets/img/jogo2.PNG'),
      new Jogo(3, 'Gamepad Challenge', 'Desafios de reflexo e coordenação para jogar sozinho ou com os amigos.', 400, './assets/img/jogo3.PNG', 25)
    ];
    this.atualizarColunas(window.innerWidth);
  }

  /** Sempre que a janela muda de tamanho, recalcula as colunas. */
  @HostListener('window:resize', ['$event'])
  aoRedimensionar(evento: UIEvent): void {
    this.atualizarColunas((evento.target as Window).innerWidth);
  }

  atualizarColunas(largura: number): void {
    if (largura < 700) {
      this.colunas = 1;
    } else if (largura < 1100) {
      this.colunas = 2;
    } else {
      this.colunas = 3;
    }
  }

  comprar(jogo: Jogo): void {
    alert(`"${jogo.nome}" foi adicionado ao carrinho!`);
  }
}
