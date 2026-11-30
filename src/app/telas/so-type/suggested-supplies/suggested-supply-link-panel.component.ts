import { Component, EventEmitter, Input, Output, computed, signal } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonModule } from 'primeng/button';
import { PaginatorModule, PaginatorState } from 'primeng/paginator';
import { SkeletonModule } from 'primeng/skeleton';

import { SuggestedSupplyCardComponent } from './suggested-supply-card.component';
import { SuggestedSupplyFilterComponent } from './suggested-supply-filter.component';
import { SuggestedSupplyFilters, emptySuggestedSupplyFilters, matchesSuggestedSupplyFilters } from './suggested-supply-filters';
import { SuggestedSupplyView } from './suggested-supply.model';

/** Painel "Vincular insumo sugerido": lista os que ainda não estão neste Tipo OS, com seleção múltipla. */
@Component({
  selector: 'app-suggested-supply-link-panel',
  standalone: true,
  imports: [TranslateModule, ButtonModule, PaginatorModule, SkeletonModule, SuggestedSupplyCardComponent, SuggestedSupplyFilterComponent],
  templateUrl: './suggested-supply-link-panel.component.html',
  styleUrl: './selection-panel.css',
})
export class SuggestedSupplyLinkPanelComponent {
  private readonly candidatesSignal = signal<SuggestedSupplyView[]>([]);

  /** Insumos sugeridos ainda não vinculados a este Tipo OS. */
  @Input({ required: true }) set candidates(value: SuggestedSupplyView[]) {
    this.candidatesSignal.set(value);
    this.first.set(0);
  }
  get candidates(): SuggestedSupplyView[] {
    return this.candidatesSignal();
  }

  @Output() link = new EventEmitter<number[]>();
  @Output() cancel = new EventEmitter<void>();

  readonly rows = 3;
  readonly first = signal(0);
  readonly loading = signal(false);
  readonly selected = signal<ReadonlySet<number>>(new Set());
  readonly filtersOpen = signal(false);
  /** Em edição (painel e chips) e aplicado no último "Atualizar". */
  readonly draftFilters = signal<SuggestedSupplyFilters>(emptySuggestedSupplyFilters());
  private readonly appliedFilters = signal<SuggestedSupplyFilters>(emptySuggestedSupplyFilters());

  /** Candidatos que atendem ao filtro aplicado. A seleção continua valendo para os que saem da lista. */
  readonly filtered = computed(() =>
    this.candidatesSignal().filter((item) => matchesSuggestedSupplyFilters(item, this.appliedFilters())),
  );

  readonly pageItems = computed(() => this.filtered().slice(this.first(), this.first() + this.rows));

  toggle(id: number, checked: boolean): void {
    this.selected.update((current) => {
      const next = new Set(current);
      checked ? next.add(id) : next.delete(id);
      return next;
    });
  }

  confirm(): void {
    if (this.selected().size > 0) {
      this.link.emit([...this.selected()]);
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
}
