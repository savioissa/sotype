import { Injectable, computed, signal } from '@angular/core';

import { soTypes } from './so-type.mock';
import {
  soClasses,
  soTypeDescriptions,
  soTypeDetails,
  soTypeTechnologies,
  soTypeTypes,
} from './so-type-references.mock';
import { SoType, SoTypeFormValue, SoTypeView } from './so-type.model';

/**
 * Guarda os Tipos OS em memória (protótipo sem back-end).
 * Criar e editar valem até recarregar a página.
 */
@Injectable({ providedIn: 'root' })
export class SoTypeService {
  readonly types = soTypeTypes;
  readonly descriptions = soTypeDescriptions;
  readonly technologies = soTypeTechnologies;
  readonly details = soTypeDetails;
  readonly classes = soClasses;

  private readonly items = signal<SoType[]>(
    soTypes.map((item) => ({
      ...item,
      suggestedSupplyIds: [...item.suggestedSupplyIds],
      suggestedSupplySetIds: [...item.suggestedSupplySetIds],
    })),
  );

  /** Todos os Tipos OS com as referências resolvidas. */
  readonly views = computed(() => this.items().map((item) => this.toView(item)));

  findView(id: number): SoTypeView | undefined {
    return this.views().find((view) => view.id === id);
  }

  findRaw(id: number): SoType | undefined {
    return this.items().find((item) => item.id === id);
  }

  /** Valores do formulário a partir de um Tipo OS existente. */
  toFormValue(item: SoType): SoTypeFormValue {
    return {
      code: item.code,
      summary: item.summary,
      typeId: item.typeId,
      descriptionId: item.descriptionId,
      technologyId: item.technologyId,
      detailId: item.detailId,
      classId: item.classId,
    };
  }

  /** Regra: não podem existir dois Tipos OS com o mesmo Tipo + Descrição + Tecnologia + Detalhe. */
  isCombinationTaken(value: SoTypeFormValue, ignoreId: number | null = null): boolean {
    return this.items().some(
      (item) =>
        item.id !== ignoreId &&
        item.typeId === value.typeId &&
        item.descriptionId === value.descriptionId &&
        item.technologyId === value.technologyId &&
        item.detailId === value.detailId,
    );
  }

  create(value: SoTypeFormValue): SoType {
    const nextId = Math.max(0, ...this.items().map((item) => item.id)) + 1;
    const created: SoType = {
      ...this.fromForm(value),
      id: nextId,
      requires: null,
      suggestedSupplyIds: [],
      suggestedSupplySetIds: [],
    };
    this.items.update((items) => [...items, created]);
    return created;
  }

  update(id: number, value: SoTypeFormValue): void {
    this.items.update((items) =>
      items.map((item) => (item.id === id ? { ...item, ...this.fromForm(value) } : item)),
    );
  }

  // ---------- Insumos sugeridos vinculados ----------

  /** Todos os Tipos OS como estão guardados (para o painel "Copiar de outro Tipo OS"). */
  readonly raw = this.items.asReadonly();

  /** Vincula sem repetir: um insumo sugerido aparece no máximo uma vez por Tipo OS. */
  linkSupplies(soTypeId: number, supplyIds: number[]): void {
    this.items.update((items) =>
      items.map((item) =>
        item.id === soTypeId
          ? { ...item, suggestedSupplyIds: [...new Set([...item.suggestedSupplyIds, ...supplyIds])] }
          : item,
      ),
    );
  }

  /** Só tira o vínculo; o insumo sugerido continua existindo para outros Tipos OS. */
  unlinkSupply(soTypeId: number, supplyId: number): void {
    this.items.update((items) =>
      items.map((item) =>
        item.id === soTypeId
          ? { ...item, suggestedSupplyIds: item.suggestedSupplyIds.filter((id) => id !== supplyId) }
          : item,
      ),
    );
  }

  // ---------- Conjuntos de insumos sugeridos vinculados ----------

  /** Vincula sem repetir: um conjunto aparece no máximo uma vez por Tipo OS. */
  linkSupplySets(soTypeId: number, setIds: number[]): void {
    this.items.update((items) =>
      items.map((item) =>
        item.id === soTypeId
          ? { ...item, suggestedSupplySetIds: [...new Set([...item.suggestedSupplySetIds, ...setIds])] }
          : item,
      ),
    );
  }

  /** Só tira o vínculo; o conjunto continua existindo para outros Tipos OS. */
  unlinkSupplySet(soTypeId: number, setId: number): void {
    this.items.update((items) =>
      items.map((item) =>
        item.id === soTypeId
          ? { ...item, suggestedSupplySetIds: item.suggestedSupplySetIds.filter((id) => id !== setId) }
          : item,
      ),
    );
  }

  private fromForm(value: SoTypeFormValue): Omit<SoType, 'id' | 'requires' | 'suggestedSupplyIds' | 'suggestedSupplySetIds'> {
    return {
      code: value.code.trim(),
      summary: value.summary.trim(),
      typeId: value.typeId!,
      descriptionId: value.descriptionId!,
      technologyId: value.technologyId!,
      detailId: value.detailId!,
      classId: value.classId,
    };
  }

  private toView(item: SoType): SoTypeView {
    const soClass = this.classes.find((c) => c.id === item.classId) ?? null;
    return {
      id: item.id,
      code: item.code,
      summary: item.summary,
      typeName: nameOf(this.types, item.typeId),
      descriptionName: nameOf(this.descriptions, item.descriptionId),
      technologyName: nameOf(this.technologies, item.technologyId),
      detailName: nameOf(this.details, item.detailId),
      className: soClass?.name ?? null,
      classType: soClass?.classType ?? null,
      requires: item.requires,
    };
  }
}

function nameOf(list: { id: number; name: string }[], id: number): string {
  return list.find((entry) => entry.id === id)?.name ?? '';
}
