/**
 * Classe que representa um jogo vendido na loja.
 *
 * Exemplo de Programação Orientada a Objetos em TypeScript:
 * - atributos tipados (number, string)
 * - construtor com "parameter properties" (public no parâmetro já cria o atributo)
 * - parâmetro com valor padrão (desconto = 0)
 * - métodos que usam os atributos do próprio objeto (this)
 */
export class Jogo {

  constructor(
    public id: number,
    public nome: string,
    public descricao: string,
    public preco: number,
    public imagem: string,
    public desconto: number = 0
  ) { }

  /** Indica se o jogo está com desconto. */
  temDesconto(): boolean {
    return this.desconto > 0;
  }

  /** Retorna o preço já com o desconto aplicado. */
  precoFinal(): number {
    return this.preco - (this.preco * this.desconto) / 100;
  }
}
