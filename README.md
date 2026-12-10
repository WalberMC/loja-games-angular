# LH Games – Loja de Jogos em Angular

Readme feito pelo Claude!

Projeto da **Atividade 1 – Implementação da Tela Inicial do site da loja de Jogos no Angular**
(SENAI – UC Interação com APIs).

Versão em **Angular** do site da loja de jogos LH Games, que antes era feito com HTML, CSS, Bootstrap e JavaScript puro.
Com o framework, o código é dividido em componentes reutilizáveis (menu, rodapé, páginas), o que evita repetição e prepara o projeto para a integração com o Back-End (API).

Desenvolvido por **Walber Carvalho**.

---

## Funcionalidades

| Página / Componente | O que tem |
|---|---|
| **Menu** (`app-menu`) | `mat-toolbar` com logo, links de navegação com ícones (`mat-icon`) e `mat-menu` para celular |
| **Início** (`app-inicio`) | Banner com **Carousel do Bootstrap** + grade de jogos em promoção com `mat-grid-list` e `mat-card` (colunas se ajustam ao tamanho da tela) |
| **Login** (`app-login`) | Formulário com `mat-form-field` + `matInput` (usuário e senha), botão para mostrar/ocultar a senha e validação simples |
| **Rodapé** (`app-rodape`) | Créditos do desenvolvedor e ano atual |
| **Rotas** | `/inicio`, `/login` e redirecionamento de `/` para `/inicio` |

## Tecnologias

- Angular 15 + TypeScript
- Angular Material 15 (button, card, form-field, grid-list, icon, input, menu, toolbar)
- Bootstrap 5 (CSS e JS – carousel)

## Como executar

Pré-requisitos: [Node.js](https://nodejs.org/) e Angular CLI (`npm install -g @angular/cli`).

```bash
npm install
ng serve -o
```

O site abre em `http://localhost:4200/`.

> **Atenção (Windows):** não deixe o projeto em uma pasta cujo caminho tenha `!` (ex.: `DOCUMENTOS!`).
> O webpack do Angular 15 não aceita esse caractere e o `ng serve` falha.

## Estrutura

```
src/app/
├── models/jogo.ts          # classe Jogo (POO em TypeScript)
├── menu/                   # barra de navegação
├── inicio/                 # página inicial (banner + promoções)
├── login/                  # tela de login
├── rodape/                 # rodapé
├── app-routing.module.ts   # rotas
└── app.module.ts           # módulos do Angular Material, FormsModule e idioma pt-BR
```

---

## Estudo: TypeScript

### Instalação

O TypeScript é instalado pelo npm (gerenciador de pacotes do Node.js):

```bash
npm install -g typescript   # instala o compilador (tsc) globalmente
tsc --version               # confere a versão
tsc arquivo.ts              # compila arquivo.ts para arquivo.js
```

Em projetos Angular ele já vem instalado (veja `typescript` no `package.json`) e o `ng serve` / `ng build` faz a compilação automaticamente, usando as configurações do `tsconfig.json`.

### Sintaxe básica

```ts
let nome: string = 'LH Games';
let preco: number = 300;
let emPromocao: boolean = true;
let jogos: string[] = ['Neon Arcade', 'Pixel Quest'];

function calcularDesconto(valor: number, percentual: number): number {
  return valor - (valor * percentual) / 100;
}

interface Usuario {
  usuario: string;
  senha: string;
}
```

### Diferenças entre TypeScript e JavaScript

| JavaScript | TypeScript |
|---|---|
| Tipagem dinâmica: o tipo só é conhecido na execução | Tipagem **estática** opcional: `let preco: number` |
| Erros de tipo aparecem só quando o código roda | Erros aparecem **ao compilar** (e no editor) |
| Roda direto no navegador | Precisa ser **compilado (transpilado)** para JavaScript |
| Não tem interfaces, tipos e modificadores de acesso | Tem `interface`, `type`, `enum`, `public`/`private`/`protected` |
| — | Todo código JavaScript válido também é TypeScript válido (é um *superset*) |

### Orientação a objetos no TypeScript

**Classe e objeto:** a classe é o molde, e o objeto é criado a partir dela com `new`.
**Construtor:** método especial executado ao criar o objeto.
**Métodos:** funções da classe que usam os dados do próprio objeto (`this`).

Exemplo usado no projeto (`src/app/models/jogo.ts`):

```ts
export class Jogo {
  constructor(
    public id: number,
    public nome: string,
    public descricao: string,
    public preco: number,
    public imagem: string,
    public desconto: number = 0
  ) { }

  temDesconto(): boolean {
    return this.desconto > 0;
  }

  precoFinal(): number {
    return this.preco - (this.preco * this.desconto) / 100;
  }
}

// Criando objetos (instâncias) – em inicio.component.ts
const jogo = new Jogo(1, 'Neon Arcade', 'Clássicos dos fliperamas', 300, './assets/img/jogo1.PNG', 10);
jogo.precoFinal(); // 270
```

Os próprios componentes do Angular também são classes: `InicioComponent`, `LoginComponent` e outros têm atributos (`jogos`, `usuario`, `senha`) e métodos (`comprar()`, `entrar()`, `atualizarColunas()`). O decorator `@Component` liga cada classe ao seu HTML e CSS.
