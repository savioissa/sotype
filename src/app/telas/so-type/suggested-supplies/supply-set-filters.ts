import { FiltroTexto, atendeFiltroTexto, filtroTextoVazio } from '../../compartilhado/filtro-texto';
import { SuggestedSupplySetView, SupplySetStatus } from './suggested-supply.model';

/** Filtro dos conjuntos: Código e Código do insumo com operador; Status com escolha múltipla. */
export interface SupplySetFilters {
  code: FiltroTexto;
  statuses: SupplySetStatus[];
  supplyCode: FiltroTexto;
}

/** Função, não constante: a aba Dados leria um objeto exportado como entidade. */
export function emptySupplySetFilters(): SupplySetFilters {
  return { code: filtroTextoVazio(), statuses: [], supplyCode: filtroTextoVazio() };
}

/**
 * "Código do insumo" olha os insumos sugeridos do conjunto: basta um atender ao filtro.
 * Com o operador "Diferente", nenhum insumo do conjunto pode ter aquele código.
 * Vários filtros se combinam com E.
 */
export function matchesSupplySetFilters(set: SuggestedSupplySetView, f: SupplySetFilters): boolean {
  const codes = set.suggestedSupplies.map((s) => s.code);
  const supplyMatches =
    f.supplyCode.operador === 'different'
      ? codes.every((code) => atendeFiltroTexto(code, f.supplyCode))
      : codes.some((code) => atendeFiltroTexto(code, f.supplyCode)) || !f.supplyCode.valor.trim();
  return (
    atendeFiltroTexto(set.code, f.code) &&
    (f.statuses.length === 0 || f.statuses.includes(set.status)) &&
    supplyMatches
  );
}
