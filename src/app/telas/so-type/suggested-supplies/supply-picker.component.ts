import { Component, EventEmitter, Output, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonModule } from 'primeng/button';
import { PaginatorModule, PaginatorState } from 'primeng/paginator';
import { SelectButtonModule } from 'primeng/selectbutton';
import { SkeletonModule } from 'primeng/skeleton';

import { atendeFiltroTexto, filtroTextoVazio } from '../../compartilhado/filtro-texto';
import { SUPPLY_KINDS, SUPPLY_KIND_LABELS, SupplyKind, SupplyOption } from './suggested-supply.model';
import { SuggestedSupplyService } from './suggested-supply.service';
import { SupplyOptionCardComponent } from './supply-option-card.component';
import { SupplyOptionFilterComponent, SupplyOptionFilterField, SupplyOptionFilters } from './supply-option-filter.component';

/** Campos do filtro em cada aba: os mesmos do card do insumo. */
const FILTER_FIELDS: Record<SupplyKind, SupplyOptionFilterField[]> = {
  material: [
    { field: 'code', label: 'portal.generic.label.code' },
    { field: 'description', label: 'iclass.generic.label.description' },
    { field: 'unit', label: 'portal.generic.label.unit' },
    { field: 'category', label: 'portal.generic.label.category' },
  ],
  equipment: [
    { field: 'code', label: 'portal.generic.label.code' },
    { field: 'description', label: 'iclass.generic.label.description' },
    { field: 'equipmentTypeName', label: 'iclass.generic.label.model-type-description' },
  ],
  'equipment-type': [{ field: 'description', label: 'iclass.generic.label.description' }],
};

type FiltersByKind = Record<SupplyKind, SupplyOptionFilters>;

function emptyFiltersByKind(): FiltersByKind {
  return { material: {}, equipment: {}, 'equipment-type': {} };
}

/**
 * Escolha do insumo: abas Material / Equipamento / Tipo de Equipamento, 3 por página.
 * Cada aba tem o próprio filtro, que só vale no "Atualizar" e fica guardado ao trocar de aba.
 */
@Component({
  selector: 'app-supply-picker',
  standalone: true,
  imports: [
    FormsModule,
    TranslateModule,
    ButtonModule,
    PaginatorModule,
    SelectButtonModule,
    SkeletonModule,
    SupplyOptionCardComponent,
    SupplyOptionFilterComponent,
  ],
  templateUrl: './supply-picker.component.html',
  styleUrl: './supply-picker.component.css',
})
export class SupplyPickerComponent {
  private readonly service = inject(SuggestedSupplyService);

  @Output() select = new EventEmitter<SupplyOption>();

  readonly rows = 3;
  readonly kindOptions = SUPPLY_KINDS.map((kind) => ({ value: kind, label: SUPPLY_KIND_LABELS[kind] }));

  readonly kind = signal<SupplyKind>('material');
  readonly first = signal(0);
  readonly loading = signal(false);
  readonly filtersOpen = signal(false);

  /** Em edição (painel e chips) e aplicado no último "Atualizar", por aba. */
  private readonly draftByKind = signal<FiltersByKind>(emptyFiltersByKind());
  private readonly appliedByKind = signal<FiltersByKind>(emptyFiltersByKind());

  readonly fields = computed(() => FILTER_FIELDS[this.kind()]);
  readonly draftFilters = computed(() => this.draftByKind()[this.kind()]);

  readonly allOptions = computed(() => this.service.options(this.kind()));

  readonly options = computed(() => {
    const filters = this.appliedByKind()[this.kind()];
    return this.allOptions().filter((option) =>
      this.fields().every(({ field }) => atendeFiltroTexto(fieldValue(option, field), filters[field] ?? filtroTextoVazio())),
    );
  });

  readonly pageItems = computed(() => this.options().slice(this.first(), this.first() + this.rows));

  changeKind(kind: SupplyKind | null): void {
    if (kind) {
      this.kind.set(kind);
      this.first.set(0);
    }
  }

  setDraftFilters(filters: SupplyOptionFilters): void {
    this.draftByKind.update((current) => ({ ...current, [this.kind()]: filters }));
  }

  onPageChange(event: PaginatorState): void {
    this.first.set(event.first ?? 0);
  }

  /** Aplica o filtro em edição da aba atual, volta para a página 1 e recarrega. */
  refresh(): void {
    const kind = this.kind();
    this.appliedByKind.update((current) => ({ ...current, [kind]: this.draftByKind()[kind] }));
    this.first.set(0);
    this.loading.set(true);
    setTimeout(() => this.loading.set(false), 400);
  }
}

/** Texto do campo no insumo; campo vazio vale texto vazio. */
function fieldValue(option: SupplyOption, field: string): string {
  const value = option[field as keyof SupplyOption];
  return typeof value === 'string' ? value : '';
}
