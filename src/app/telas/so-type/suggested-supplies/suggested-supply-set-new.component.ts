import { Component, EventEmitter, Input, Output, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { PrimeTemplate } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { DropdownModule } from 'primeng/dropdown';
import { InputTextModule } from 'primeng/inputtext';
import { PaginatorModule, PaginatorState } from 'primeng/paginator';
import { SkeletonModule } from 'primeng/skeleton';

import { SuggestedSupplyCardComponent } from './suggested-supply-card.component';
import { SuggestedSupplyFilterComponent } from './suggested-supply-filter.component';
import { SuggestedSupplyFilters, emptySuggestedSupplyFilters, matchesSuggestedSupplyFilters } from './suggested-supply-filters';
import { SUPPLY_SET_STATUS_LABELS, SuggestedSupplyView, SupplySetStatus } from './suggested-supply.model';

/** Valores do "Novo Conjunto de Insumo sugerido". */
export interface SuggestedSupplySetFormValue {
  code: string;
  status: SupplySetStatus;
  suggestedSupplyIds: number[];
}

/**
 * Painel "Novo Conjunto de Insumo sugerido": Código e os insumos sugeridos marcados na lista (pelo menos 1).
 * Quem usa cria o conjunto e o vincula ao Tipo OS.
 */
@Component({
  selector: 'app-suggested-supply-set-new',
  standalone: true,
  imports: [FormsModule, TranslateModule, PrimeTemplate, ButtonModule, DropdownModule, InputTextModule, PaginatorModule, SkeletonModule, SuggestedSupplyCardComponent, SuggestedSupplyFilterComponent],
  templateUrl: './suggested-supply-set-new.component.html',
  styleUrl: './suggested-supply-set-new.component.css',
})
export class SuggestedSupplySetNewComponent {
  private readonly suppliesSignal = signal<SuggestedSupplyView[]>([]);

  /** Todos os insumos sugeridos que podem entrar no conjunto. */
  @Input({ required: true }) set suggestedSupplies(value: SuggestedSupplyView[]) {
    this.suppliesSignal.set(value);
  }
  get suggestedSupplies(): SuggestedSupplyView[] {
    return this.suppliesSignal();
  }

  @Output() save = new EventEmitter<SuggestedSupplySetFormValue>();
  /** Cancelar; emite `true` se algo foi preenchido (quem usa pede confirmação antes de descartar). */
  @Output() cancel = new EventEmitter<boolean>();

  readonly rows = 3;
  readonly code = signal('');
  /** Obrigatório; conjunto novo começa Ativo. */
  readonly status = signal<SupplySetStatus>('active');
  readonly statusOptions = (Object.keys(SUPPLY_SET_STATUS_LABELS) as SupplySetStatus[]).map((value) => ({
    value,
    label: SUPPLY_SET_STATUS_LABELS[value],
  }));
  readonly selected = signal<ReadonlySet<number>>(new Set());
  readonly first = signal(0);
  readonly loading = signal(false);
  readonly filtersOpen = signal(false);
  /** Em edição (painel e chips) e aplicado no último "Atualizar". */
  readonly draftFilters = signal<SuggestedSupplyFilters>(emptySuggestedSupplyFilters());
  private readonly appliedFilters = signal<SuggestedSupplyFilters>(emptySuggestedSupplyFilters());

  /** Insumos que atendem ao filtro aplicado. Os marcados continuam marcados mesmo fora da lista. */
  readonly filtered = computed(() =>
    this.suppliesSignal().filter((item) => matchesSuggestedSupplyFilters(item, this.appliedFilters())),
  );

  readonly pageItems = computed(() => this.filtered().slice(this.first(), this.first() + this.rows));
  readonly valid = computed(() => this.code().trim() !== '' && this.selected().size > 0);

  get hasData(): boolean {
    return this.code().trim() !== '' || this.status() !== 'active' || this.selected().size > 0;
  }

  toggle(id: number, checked: boolean): void {
    this.selected.update((current) => {
      const next = new Set(current);
      checked ? next.add(id) : next.delete(id);
      return next;
    });
  }

  submit(): void {
    if (this.valid()) {
      this.save.emit({ code: this.code(), status: this.status(), suggestedSupplyIds: [...this.selected()] });
    }
  }

  /** Aplica o filtro em edição, volta para a página 1 e recarrega. */
  refresh(): void {
    this.appliedFilters.set(this.draftFilters());
    this.first.set(0);
    this.loading.set(true);
    setTimeout(() => this.loading.set(false), 400);
  }

  onPageChange(event: PaginatorState): void {
    this.first.set(event.first ?? 0);
  }
}
