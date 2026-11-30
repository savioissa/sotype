import { FiltroTexto, atendeFiltroTexto, filtroTextoVazio } from '../../compartilhado/filtro-texto';
import { SuggestedSupplyView } from './suggested-supply.model';

/** Filtro dos insumos sugeridos: os 6 campos são texto com operador. */
export interface SuggestedSupplyFilters {
  code: FiltroTexto;
  materialCode: FiltroTexto;
  materialDescription: FiltroTexto;
  equipmentCode: FiltroTexto;
  equipmentDescription: FiltroTexto;
  equipmentTypeDescription: FiltroTexto;
}

export type SuggestedSupplyFilterField = keyof SuggestedSupplyFilters;

/** Rótulo (tag) de cada campo, na ordem do painel. */
export const SUGGESTED_SUPPLY_FILTER_LABELS: Record<SuggestedSupplyFilterField, string> = {
  code: 'iclass.generic.label.supply-code',
  materialCode: 'iclass.generic.label.material-code',
  materialDescription: 'iclass.generic.label.material-description',
  equipmentCode: 'iclass.generic.label.model-code',
  equipmentDescription: 'iclass.generic.label.model-description',
  equipmentTypeDescription: 'iclass.generic.label.model-type-description',
};

/** Função, não constante: a aba Dados leria um objeto exportado como entidade. */
export function emptySuggestedSupplyFilters(): SuggestedSupplyFilters {
  return {
    code: filtroTextoVazio(),
    materialCode: filtroTextoVazio(),
    materialDescription: filtroTextoVazio(),
    equipmentCode: filtroTextoVazio(),
    equipmentDescription: filtroTextoVazio(),
    equipmentTypeDescription: filtroTextoVazio(),
  };
}

export function hasSuggestedSupplyFilter(f: SuggestedSupplyFilters): boolean {
  return Object.values(f).some((filtro: FiltroTexto) => filtro.valor.trim() !== '');
}

/**
 * Os campos que o insumo não tem valem texto vazio: um filtro de "Código do material" só encontra materiais.
 * A descrição do tipo de equipamento vale para o tipo de equipamento e para o tipo do equipamento.
 * Vários filtros se combinam com E.
 */
export function matchesSuggestedSupplyFilters(item: SuggestedSupplyView, f: SuggestedSupplyFilters): boolean {
  const s = item.supply;
  const material = s.kind === 'material';
  const equipment = s.kind === 'equipment';
  const equipmentType = s.kind === 'equipment-type' ? s.description : equipment ? (s.equipmentTypeName ?? '') : '';
  return (
    atendeFiltroTexto(item.code, f.code) &&
    atendeFiltroTexto(material ? (s.code ?? '') : '', f.materialCode) &&
    atendeFiltroTexto(material ? s.description : '', f.materialDescription) &&
    atendeFiltroTexto(equipment ? (s.code ?? '') : '', f.equipmentCode) &&
    atendeFiltroTexto(equipment ? s.description : '', f.equipmentDescription) &&
    atendeFiltroTexto(equipmentType, f.equipmentTypeDescription)
  );
}
