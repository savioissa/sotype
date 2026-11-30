/** De que tipo é o insumo de um insumo sugerido. */
export type SupplyKind = 'material' | 'equipment' | 'equipment-type';

export interface Material {
  id: number;
  code: string;
  description: string;
  /** Unidade de medida (ex.: UND, M). As quantidades do insumo sugerido usam esta unidade. */
  unit: string;
  category: string | null;
}

export interface EquipmentType {
  id: number;
  description: string;
}

export interface Equipment {
  id: number;
  code: string;
  description: string;
  equipmentTypeId: number;
}

/**
 * Insumo sugerido: existe sozinho e pode ser vinculado a vários Tipos OS.
 * O insumo é exatamente um entre material, equipamento e tipo de equipamento.
 */
export interface SuggestedSupply {
  id: number;
  code: string;
  materialId: number | null;
  equipmentId: number | null;
  equipmentTypeId: number | null;
  lowerQuantity: number;
  upperQuantity: number;
  suggestedQuantity: number;
}

/** Um insumo pronto para exibir, qualquer que seja o tipo. Campos que o tipo não tem ficam nulos. */
export interface SupplyOption {
  kind: SupplyKind;
  id: number;
  code: string | null;
  description: string;
  unit: string | null;
  category: string | null;
  equipmentTypeName: string | null;
}

/** Insumo sugerido pronto para exibir. */
export interface SuggestedSupplyView {
  id: number;
  code: string;
  supply: SupplyOption;
  lowerQuantity: number;
  upperQuantity: number;
  suggestedQuantity: number;
}

/** Status do conjunto. Só informa: conjunto inativo pode ser vinculado normalmente. */
export type SupplySetStatus = 'active' | 'inactive';

/** Tags de tradução de cada status. */
export const SUPPLY_SET_STATUS_LABELS: Record<SupplySetStatus, string> = {
  active: 'portal.generic.label.active',
  inactive: 'portal.generic.label.inactive',
};

/** Conjunto de insumos sugeridos: agrupa insumos sugeridos existentes e pode ser vinculado a vários Tipos OS. */
export interface SuggestedSupplySet {
  id: number;
  code: string;
  status: SupplySetStatus;
  /** Pelo menos 1. */
  suggestedSupplyIds: number[];
}

/** Conjunto pronto para exibir, com os insumos sugeridos resolvidos. */
export interface SuggestedSupplySetView {
  id: number;
  code: string;
  status: SupplySetStatus;
  suggestedSupplies: SuggestedSupplyView[];
}

/** Valores do formulário "Novo Insumo Sugerido". */
export interface SuggestedSupplyFormValue {
  code: string;
  suggestedQuantity: number | null;
  lowerQuantity: number | null;
  upperQuantity: number | null;
  supply: SupplyOption | null;
}

/** Tags de tradução de cada tipo de insumo. */
export const SUPPLY_KIND_LABELS: Record<SupplyKind, string> = {
  material: 'iclass.generic.label.material',
  equipment: 'portal.generic.label.model',
  'equipment-type': 'portal.generic.label.model-type',
};

export const SUPPLY_KINDS: SupplyKind[] = ['material', 'equipment', 'equipment-type'];

export function emptySuggestedSupplyForm(): SuggestedSupplyFormValue {
  return { code: '', suggestedQuantity: null, lowerQuantity: null, upperQuantity: null, supply: null };
}

/** Erros por campo (tag de tradução), seguindo Inferior ≤ Sugerida ≤ Superior e valores maiores que zero. */
export interface SuggestedSupplyFormErrors {
  suggestedQuantity?: string;
  lowerQuantity?: string;
  upperQuantity?: string;
}

const GREATER_THAN_ZERO = 'iclass.generic.label.value-greater-than-zero';

export function validateSuggestedSupplyForm(value: SuggestedSupplyFormValue): SuggestedSupplyFormErrors {
  const errors: SuggestedSupplyFormErrors = {};
  const { lowerQuantity: lower, upperQuantity: upper, suggestedQuantity: suggested } = value;

  if (lower !== null && lower <= 0) errors.lowerQuantity = GREATER_THAN_ZERO;
  if (upper !== null && upper <= 0) errors.upperQuantity = GREATER_THAN_ZERO;
  if (suggested !== null && suggested <= 0) errors.suggestedQuantity = GREATER_THAN_ZERO;

  if (!errors.lowerQuantity && !errors.upperQuantity && lower !== null && upper !== null && upper < lower) {
    errors.upperQuantity = 'iclass.generic.label.upper-quantity-below-lower';
  }

  const rangeIsValid =
    lower !== null && upper !== null && !errors.lowerQuantity && !errors.upperQuantity;
  if (!errors.suggestedQuantity && rangeIsValid && suggested !== null && (suggested < lower || suggested > upper)) {
    errors.suggestedQuantity = 'iclass.generic.label.suggested-quantity-out-of-range';
  }
  return errors;
}

export function isSuggestedSupplyFormValid(value: SuggestedSupplyFormValue): boolean {
  return (
    value.code.trim() !== '' &&
    value.suggestedQuantity !== null &&
    value.lowerQuantity !== null &&
    value.upperQuantity !== null &&
    value.supply !== null &&
    Object.keys(validateSuggestedSupplyForm(value)).length === 0
  );
}
