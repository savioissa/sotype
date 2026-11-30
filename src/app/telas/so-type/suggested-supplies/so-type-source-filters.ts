import { FiltroTexto, atendeFiltroTexto, filtroTextoVazio } from '../../compartilhado/filtro-texto';

/** Filtro dos Tipos OS nos painéis "Copiar de outro Tipo OS": Código e Resumo, com operador. */
export interface SoTypeSourceFilters {
  code: FiltroTexto;
  summary: FiltroTexto;
}

/** Função, não constante: a aba Dados leria um objeto exportado como entidade. */
export function emptySoTypeSourceFilters(): SoTypeSourceFilters {
  return { code: filtroTextoVazio(), summary: filtroTextoVazio() };
}

/** Os dois filtros se combinam com E. */
export function matchesSoTypeSourceFilters(source: { code: string; summary: string }, f: SoTypeSourceFilters): boolean {
  return atendeFiltroTexto(source.code, f.code) && atendeFiltroTexto(source.summary, f.summary);
}
