/** Operadores de um filtro de texto. */
export type OperadorTexto = 'contains' | 'equals' | 'different' | 'starts-with' | 'ends-with';

export interface OpcaoOperador {
  valor: OperadorTexto;
  /** Tag do nome do operador (dropdown). */
  tag: string;
  /** Símbolo no chip de "Filtros selecionados"; sem símbolo, o chip usa o nome do operador. */
  simbolo?: string;
}

/**
 * Operadores na ordem do dropdown. "Contém" é o padrão.
 * Função, não constante: a aba Dados do prototipador leria uma lista exportada como entidade.
 */
export function operadoresTexto(): OpcaoOperador[] {
  return [
    { valor: 'contains', tag: 'iclass.generic.label.contains', simbolo: ':' },
    { valor: 'equals', tag: 'portal.generic.label.equal', simbolo: '=' },
    { valor: 'different', tag: 'iclass.generic.label.different', simbolo: '≠' },
    { valor: 'starts-with', tag: 'iclass.generic.label.starts-with' },
    { valor: 'ends-with', tag: 'iclass.generic.label.ends-with' }
  ];
}

export interface FiltroTexto {
  operador: OperadorTexto;
  valor: string;
}

export function filtroTextoVazio(): FiltroTexto {
  return { operador: 'contains', valor: '' };
}

/** Texto sem espaços nas pontas, em minúsculas e sem acentos. */
export function normalizar(texto: string): string {
  return texto.trim().toLocaleLowerCase('pt-BR').normalize('NFD').replace(/[̀-ͯ]/g, '');
}

/** O campo atende ao filtro? Filtro sem valor aceita tudo. */
export function atendeFiltroTexto(campo: string, filtro: FiltroTexto): boolean {
  const valor = normalizar(filtro.valor);
  if (!valor) {
    return true;
  }
  const texto = normalizar(campo);
  switch (filtro.operador) {
    case 'equals':
      return texto === valor;
    case 'different':
      return texto !== valor;
    case 'starts-with':
      return texto.startsWith(valor);
    case 'ends-with':
      return texto.endsWith(valor);
    default:
      return texto.includes(valor);
  }
}
