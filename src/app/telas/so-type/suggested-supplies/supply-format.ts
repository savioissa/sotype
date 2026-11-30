import { SupplyOption } from './suggested-supply.model';

const NUMBER_FORMAT = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 });

/** "40 UND", ou só "1" quando o insumo não tem unidade (equipamento e tipo de equipamento). */
export function formatQuantity(value: number, unit: string | null): string {
  const number = NUMBER_FORMAT.format(value);
  return unit ? `${number} ${unit}` : number;
}

/** "Switch de rede (8 portas) - UND": descrição do insumo com a unidade, quando houver. */
export function supplyDescription(supply: SupplyOption): string {
  return supply.unit ? `${supply.description} - ${supply.unit}` : supply.description;
}
