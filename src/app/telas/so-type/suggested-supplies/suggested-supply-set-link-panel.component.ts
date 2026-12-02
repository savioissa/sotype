import { Component, EventEmitter, Input, Output, computed, signal } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonModule } from 'primeng/button';
import { PaginatorModule, PaginatorState } from 'primeng/paginator';
import { SkeletonModule } from 'primeng/skeleton';

import { SuggestedSupplySetCardComponent } from './suggested-supply-set-card.component';
import { SuggestedSupplySetView } from './suggested-supply.model';
import { SupplySetFilterComponent } from './supply-set-filter.component';
import { SupplySetFilters, emptySupplySetFilters, matchesSupplySetFilters } from './supply-set-filters';

/** Painel "Vincular Conjunto de insumo sugerido": lista os conjuntos que ainda não estão neste Tipo OS. */
@Component({
  selector: 'app-suggested-supply-set-link-panel',
  standalone: true,
  imports: [TranslateModule, ButtonModule, PaginatorModule, SkeletonModule, SuggestedSupplySetCardComponent, SupplySetFilterComponent],
  templateUrl: './suggested-supply-set-link-panel.component.html',
  styleUrl: './selection-panel.css',
})
export class SuggestedSupplySetLinkPanelComponent {
  private readonly candidatesSignal = signal<SuggestedSupplySetView[]>([]);

  /** Conjuntos ainda não vinculados a este Tipo OS. */
  @Input({ required: true }) set candidates(value: SuggestedSupplySetView[]) {
    this.candidatesSignal.set(value);
    this.first.set(0);
  }
  get candidates(): SuggestedSupplySetView[] {
    return this.candidatesSignal();
  }

  /** Há algum conjunto cadastrado no sistema (vinculado ou não a este Tipo OS)? Sem nenhum, o vazio diz isso. */
  @Input() hasRegisteredSets: boolean = true;

  @Output() link = new EventEmitter<number[]>();
  @Output() cancel = new EventEmitter<void>();

  readonly rows = 3;
  readonly first = signal(0);
  readonly loading = signal(false);
  readonly selected = signal<ReadonlySet<number>>(new Set());
  readonly filtersOpen = signal(false);
  /** Em edição (painel e chips) e aplicado no último "Atualizar". */
  readonly draftFilters = signal<SupplySetFilters>(emptySupplySetFilters());
  private readonly appliedFilters = signal<SupplySetFilters>(emptySupplySetFilters());

  /** Candidatos que atendem ao filtro aplicado. A seleção continua valendo para os que saem da lista. */
  readonly filtered = computed(() =>
    this.candidatesSignal().filter((set) => matchesSupplySetFilters(set, this.appliedFilters())),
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
