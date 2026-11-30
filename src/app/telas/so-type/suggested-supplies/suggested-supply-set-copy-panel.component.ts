import { Component, EventEmitter, Input, Output, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { PaginatorModule, PaginatorState } from 'primeng/paginator';
import { SkeletonModule } from 'primeng/skeleton';
import { TagModule } from 'primeng/tag';

import { SUPPLY_SET_STATUS_LABELS, SuggestedSupplySetView } from './suggested-supply.model';
import { SoTypeSourceFilterComponent } from './so-type-source-filter.component';
import { SoTypeSourceFilters, emptySoTypeSourceFilters, matchesSoTypeSourceFilters } from './so-type-source-filters';

/** Um Tipo OS de onde copiar, com os conjuntos de insumos sugeridos dele. */
export interface SoTypeSetCopySource {
  id: number;
  code: string;
  summary: string;
  supplySets: SuggestedSupplySetView[];
}

/**
 * Painel "Copiar de outro Tipo OS" da seção de conjuntos. Marcar um Tipo OS abre a tabela com os conjuntos dele,
 * todos marcados; os que já estão neste Tipo OS aparecem travados ("Já vinculado").
 * "Copiar (n)" conta os conjuntos marcados.
 */
@Component({
  selector: 'app-suggested-supply-set-copy-panel',
  standalone: true,
  imports: [FormsModule, TranslateModule, ButtonModule, CheckboxModule, PaginatorModule, SkeletonModule, TagModule, SoTypeSourceFilterComponent],
  templateUrl: './suggested-supply-set-copy-panel.component.html',
  styleUrls: ['./selection-panel.css', './suggested-supply-copy-panel.component.css'],
})
export class SuggestedSupplySetCopyPanelComponent {
  private readonly sourcesSignal = signal<SoTypeSetCopySource[]>([]);
  private readonly linked = signal<ReadonlySet<number>>(new Set());

  /** Os outros Tipos OS (o atual não entra). */
  @Input({ required: true }) set sources(value: SoTypeSetCopySource[]) {
    this.sourcesSignal.set(value);
    this.first.set(0);
  }
  get sources(): SoTypeSetCopySource[] {
    return this.sourcesSignal();
  }

  /** Conjuntos já vinculados ao Tipo OS atual. */
  @Input() set linkedIds(value: number[]) {
    this.linked.set(new Set(value));
  }

  @Output() copy = new EventEmitter<number[]>();
  @Output() cancel = new EventEmitter<void>();

  readonly rows = 3;
  readonly statusLabels = SUPPLY_SET_STATUS_LABELS;
  readonly first = signal(0);
  readonly loading = signal(false);
  readonly selectedSources = signal<ReadonlySet<number>>(new Set());
  readonly selectedSets = signal<ReadonlySet<number>>(new Set());

  readonly filtersOpen = signal(false);
  /** Em edição (painel e chips) e aplicado no último "Atualizar". */
  readonly draftFilters = signal<SoTypeSourceFilters>(emptySoTypeSourceFilters());
  private readonly appliedFilters = signal<SoTypeSourceFilters>(emptySoTypeSourceFilters());

  /** Tipos OS que atendem ao filtro aplicado. O que foi marcado continua marcado fora da lista. */
  readonly filtered = computed(() =>
    this.sourcesSignal().filter((source) => matchesSoTypeSourceFilters(source, this.appliedFilters())),
  );

  readonly pageItems = computed(() => this.filtered().slice(this.first(), this.first() + this.rows));

  isLinked(setId: number): boolean {
    return this.linked().has(setId);
  }

  supplyCodes(set: SuggestedSupplySetView): string {
    return set.suggestedSupplies.map((s) => s.code).join(', ');
  }

  toggleSource(source: SoTypeSetCopySource, checked: boolean): void {
    this.selectedSources.update((current) => withItem(current, source.id, checked));
    const ids = source.supplySets.map((s) => s.id).filter((id) => !this.isLinked(id));
    if (checked) {
      this.selectedSets.update((current) => new Set([...current, ...ids]));
    } else {
      // Mantém os conjuntos que também estão em outro Tipo OS ainda marcado.
      const stillSelected = new Set(
        this.sourcesSignal()
          .filter((s) => this.selectedSources().has(s.id))
          .flatMap((s) => s.supplySets.map((x) => x.id)),
      );
      this.selectedSets.update((current) => new Set([...current].filter((id) => !ids.includes(id) || stillSelected.has(id))));
    }
  }

  toggleSet(setId: number, checked: boolean): void {
    this.selectedSets.update((current) => withItem(current, setId, checked));
  }

  confirm(): void {
    if (this.selectedSets().size > 0) {
      this.copy.emit([...this.selectedSets()]);
    }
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

  tablePage(source: SoTypeSetCopySource): SoTypeSetCopySource['supplySets'] {
    const first = this.tableFirstOf(source.id);
    return source.supplySets.slice(first, first + this.tableRows);
  }

  onTablePageChange(sourceId: number, event: PaginatorState): void {
    this.tableFirst.update((current) => new Map(current).set(sourceId, event.first ?? 0));
  }

  /** Itens que podem ser marcados (os já vinculados ficam travados e não contam). */
  available(source: SoTypeSetCopySource): number[] {
    return source.supplySets.map((x) => x.id).filter((id) => !this.isLinked(id));
  }

  selectedCount(source: SoTypeSetCopySource): number {
    return this.available(source).filter((id) => this.selectedSets().has(id)).length;
  }

  allSelected(source: SoTypeSetCopySource): boolean {
    const ids = this.available(source);
    return ids.length > 0 && ids.every((id) => this.selectedSets().has(id));
  }

  /** Marca ou desmarca todos os disponíveis do Tipo OS, em todas as páginas da tabela. */
  toggleAll(source: SoTypeSetCopySource, checked: boolean): void {
    const ids = this.available(source);
    this.selectedSets.update((current) => {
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
