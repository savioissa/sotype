import { Injectable, computed, signal } from '@angular/core';

import { suggestedSupplySets } from './suggested-supply-set.mock';
import { equipmentTypes, equipments, materials, suggestedSupplies } from './suggested-supply.mock';
import {
  SuggestedSupply,
  SuggestedSupplyFormValue,
  SuggestedSupplySet,
  SuggestedSupplySetView,
  SupplySetStatus,
  SuggestedSupplyView,
  SupplyKind,
  SupplyOption,
} from './suggested-supply.model';

/** Guarda os insumos sugeridos em memória (protótipo sem back-end). */
@Injectable({ providedIn: 'root' })
export class SuggestedSupplyService {
  private readonly items = signal<SuggestedSupply[]>(suggestedSupplies.map((item) => ({ ...item })));

  readonly views = computed(() => this.items().map((item) => this.toView(item)));

  /** Insumos disponíveis para escolher, por tipo. */
  options(kind: SupplyKind): SupplyOption[] {
    switch (kind) {
      case 'material':
        return materials.map((m) => this.materialOption(m.id));
      case 'equipment':
        return equipments.map((e) => this.equipmentOption(e.id));
      case 'equipment-type':
        return equipmentTypes.map((t) => this.equipmentTypeOption(t.id));
    }
  }

  viewsByIds(ids: number[]): SuggestedSupplyView[] {
    const byId = new Map(this.views().map((view) => [view.id, view]));
    return ids.map((id) => byId.get(id)).filter((view): view is SuggestedSupplyView => !!view);
  }

  create(value: SuggestedSupplyFormValue): SuggestedSupply {
    const supply = value.supply!;
    const created: SuggestedSupply = {
      id: Math.max(0, ...this.items().map((item) => item.id)) + 1,
      code: value.code.trim(),
      materialId: supply.kind === 'material' ? supply.id : null,
      equipmentId: supply.kind === 'equipment' ? supply.id : null,
      equipmentTypeId: supply.kind === 'equipment-type' ? supply.id : null,
      lowerQuantity: value.lowerQuantity!,
      upperQuantity: value.upperQuantity!,
      suggestedQuantity: value.suggestedQuantity!,
    };
    this.items.update((items) => [...items, created]);
    return created;
  }

  private toView(item: SuggestedSupply): SuggestedSupplyView {
    const supply =
      item.materialId !== null
        ? this.materialOption(item.materialId)
        : item.equipmentId !== null
          ? this.equipmentOption(item.equipmentId)
          : this.equipmentTypeOption(item.equipmentTypeId!);
    return {
      id: item.id,
      code: item.code,
      supply,
      lowerQuantity: item.lowerQuantity,
      upperQuantity: item.upperQuantity,
      suggestedQuantity: item.suggestedQuantity,
    };
  }

  // ---------- Conjuntos ----------

  private readonly sets = signal<SuggestedSupplySet[]>(
    suggestedSupplySets.map((set) => ({ ...set, suggestedSupplyIds: [...set.suggestedSupplyIds] })),
  );

  readonly setViews = computed(() =>
    this.sets().map<SuggestedSupplySetView>((set) => ({
      id: set.id,
      code: set.code,
      status: set.status,
      suggestedSupplies: this.viewsByIds(set.suggestedSupplyIds),
    })),
  );

  setViewsByIds(ids: number[]): SuggestedSupplySetView[] {
    const byId = new Map(this.setViews().map((view) => [view.id, view]));
    return ids.map((id) => byId.get(id)).filter((view): view is SuggestedSupplySetView => !!view);
  }

  createSet(code: string, status: SupplySetStatus, suggestedSupplyIds: number[]): SuggestedSupplySet {
    const created: SuggestedSupplySet = {
      id: Math.max(0, ...this.sets().map((set) => set.id)) + 1,
      code: code.trim(),
      status,
      suggestedSupplyIds: [...suggestedSupplyIds],
    };
    this.sets.update((sets) => [...sets, created]);
    return created;
  }

  private materialOption(id: number): SupplyOption {
    const m = materials.find((x) => x.id === id)!;
    return { kind: 'material', id, code: m.code, description: m.description, unit: m.unit, category: m.category, equipmentTypeName: null };
  }

  private equipmentOption(id: number): SupplyOption {
    const e = equipments.find((x) => x.id === id)!;
    const type = equipmentTypes.find((t) => t.id === e.equipmentTypeId)?.description ?? null;
    return { kind: 'equipment', id, code: e.code, description: e.description, unit: null, category: null, equipmentTypeName: type };
  }

  private equipmentTypeOption(id: number): SupplyOption {
    const t = equipmentTypes.find((x) => x.id === id)!;
    return { kind: 'equipment-type', id, code: null, description: t.description, unit: null, category: null, equipmentTypeName: null };
  }
}
