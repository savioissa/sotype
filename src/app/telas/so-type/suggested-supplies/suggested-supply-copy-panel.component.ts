import { Component, EventEmitter, Input, Output, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { PaginatorModule, PaginatorState } from 'primeng/paginator';
import { SkeletonModule } from 'primeng/skeleton';
import { TagModule } from 'primeng/tag';

import { SUPPLY_KIND_LABELS, SuggestedSupplyView } from './suggested-supply.model';
import { SoTypeSourceFilterComponent } from './so-type-source-filter.component';
import { SoTypeSourceFilters, emptySoTypeSourceFilters, matchesSoTypeSourceFilters } from './so-type-source-filters';
import { formatQuantity, supplyDescription } from './supply-format';

/** Um Tipo OS de onde copiar, com os insumos sugeridos dele. */
export interface SoTypeCopySource {
  id: number;
  code: string;
  summary: string;
  suggestedSupplies: SuggestedSupplyView[];
}

/**
 * Painel "Copiar de outro Tipo OS". Marcar um Tipo OS abre a tabela com os insumos sugeridos dele,
 * todos marcados; os que já estão neste Tipo OS aparecem travados ("Já vinculado").
 * "Copiar (n)" conta os insumos sugeridos marcados.
 */
@Component({
  selector: 'app-suggested-supply-copy-panel',
  standalone: true,
  imports: [FormsModule, TranslateModule, ButtonModule, CheckboxModule, PaginatorModule, SkeletonModule, TagModule, SoTypeSourceFilterComponent],
  templateUrl: './suggested-supply-copy-panel.component.html',
  styleUrls: ['./selection-panel.css', './suggested-supply-copy-panel.component.css'],
})
export class SuggestedSupplyCopyPanelComponent {
  private readonly sourcesSignal = signal<SoTypeCopySource[]>([]);
  private readonly linked = signal<ReadonlySet<number>>(new Set());

  /** Os outros Tipos OS (o atual não entra). */
  @Input({ required: true }) set sources(value: SoTypeCopySource[]) {
    this.sourcesSignal.set(value);
    this.first.set(0);
  }
  get sources(): SoTypeCopySource[] {
    return this.sourcesSignal();
  }

  /** Insumos sugeridos já vinculados ao Tipo OS atual. */
  @Input() set linkedIds(value: number[]) {
    this.linked.set(new Set(value));
  }

  @Output() copy = new EventEmitter<number[]>();
  @Output() cancel = new EventEmitter<void>();

  readonly rows = 3;
  readonly kindLabels = SUPPLY_KIND_LABELS;
  readonly first = signal(0);
  readonly loading = signal(false);
  readonly selectedSources = signal<ReadonlySet<number>>(new Set());
  readonly selectedSupplies = signal<ReadonlySet<number>>(new Set());

  readonly filtersOpen = signal(false);
  /** Em edição (painel e chips) e aplicado no último "Atualizar". */
  readonly draftFilters = signal<SoTypeSourceFilters>(emptySoTypeSourceFilters());
  private readonly appliedFilters = signal<SoTypeSourceFilters>(emptySoTypeSourceFilters());

  /** Tipos OS que atendem ao filtro aplicado. O que foi marcado continua marcado fora da lista. */
  readonly filtered = computed(() =>
    this.sourcesSignal().filter((source) => matchesSoTypeSourceFilters(source, this.appliedFilters())),
  );

  readonly pageItems = computed(() => this.filtered().slice(this.first(), this.first() + this.rows));

  isLinked(supplyId: number): boolean {
    return this.linked().has(supplyId);
  }

  toggleSource(source: SoTypeCopySource, checked: boolean): void {
    this.selectedSources.update((current) => withItem(current, source.id, checked));
    const ids = source.suggestedSupplies.map((s) => s.id).filter((id) => !this.isLinked(id));
    if (checked) {
      this.selectedSupplies.update((current) => new Set([...current, ...ids]));
    } else {
      // Mantém os insumos que também estão em outro Tipo OS ainda marcado.
      const stillSelected = new Set(
        this.sourcesSignal()
          .filter((s) => this.selectedSources().has(s.id))
          .flatMap((s) => s.suggestedSupplies.map((x) => x.id)),
      );
      this.selectedSupplies.update((current) => new Set([...current].filter((id) => !ids.includes(id) || stillSelected.has(id))));
    }
  }

  toggleSupply(supplyId: number, checked: boolean): void {
    this.selectedSupplies.update((current) => withItem(current, supplyId, checked));
  }

  confirm(): void {
    if (this.selectedSupplies().size > 0) {
      this.copy.emit([...this.selectedSupplies()]);
    }
  }

  description(item: SuggestedSupplyView): string {
    return supplyDescription(item.supply);
  }

  quantity(value: number): string {
    return formatQuantity(value, null);
  }

  onPageChange(event: PaginatorState): void {
    this.first.set(event.first ?? 0);
  }

  /** Aplica o filtro em edição, volta para a página 1 e recarrega. */
  refresh(): void {
    this.appliedFilters.set(this.draftFilters());
    this.first.set(0);
    this.loading.set(true);
    setTimeout(() => this.loading.set(false), 400);
  }

  // ---------- Tabela do Tipo OS marcado: 5 linhas por página, contador e marcar todos ----------

  readonly tableRows = 5;
  private readonly tableFirst = signal<ReadonlyMap<number, number>>(new Map());

  tableFirstOf(sourceId: number): number {
    return this.tableFirst().get(sourceId) ?? 0;
  }

  tablePage(source: SoTypeCopySource): SoTypeCopySource['suggestedSupplies'] {
    const first = this.tableFirstOf(source.id);
    return source.suggestedSupplies.slice(first, first + this.tableRows);
  }

  onTablePageChange(sourceId: number, event: PaginatorState): void {
    this.tableFirst.update((current) => new Map(current).set(sourceId, event.first ?? 0));
  }

  /** Itens que podem ser marcados (os já vinculados ficam travados e não contam). */
  available(source: SoTypeCopySource): number[] {
    return source.suggestedSupplies.map((x) => x.id).filter((id) => !this.isLinked(id));
  }

  selectedCount(source: SoTypeCopySource): number {
    return this.available(source).filter((id) => this.selectedSupplies().has(id)).length;
  }

  allSelected(source: SoTypeCopySource): boolean {
    const ids = this.available(source);
    return ids.length > 0 && ids.every((id) => this.selectedSupplies().has(id));
  }

  /** Marca ou desmarca todos os disponíveis do Tipo OS, em todas as páginas da tabela. */
  toggleAll(source: SoTypeCopySource, checked: boolean): void {
    const ids = this.available(source);
    this.selectedSupplies.update((current) => {
      const next = new Set(current);
      ids.forEach((id) => (checked ? next.add(id) : next.delete(id)));
      return next;
    });
  }
}

function withItem(set: ReadonlySet<number>, id: number, include: boolean): ReadonlySet<number> {
  const next = new Set(set);
  include ? next.add(id) : next.delete(id);
  return next;
}
