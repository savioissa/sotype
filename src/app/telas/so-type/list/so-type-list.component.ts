import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonModule } from 'primeng/button';
import { PaginatorModule, PaginatorState } from 'primeng/paginator';
import { SkeletonModule } from 'primeng/skeleton';

import { CampoOrdenavel, IclGenericOrderingComponent, Ordenacao } from '../../compartilhado/icl-generic-ordering/icl-generic-ordering.component';
import { SoTypeView } from '../so-type.model';
import { SoTypeService } from '../so-type.service';
import { SoTypeCardComponent } from './so-type-card.component';
import { SoTypeFilterComponent } from './so-type-filter.component';
import { SoTypeFilters, emptySoTypeFilters, matchesSoTypeFilters } from './so-type-filters';

type SortField = Exclude<keyof SoTypeView, 'id'>;

/**
 * Lista de Tipos OS, no padrão de telas de lista (Trabalho/assets/padrao-telas-de-lista.md).
 * Filtro e ordenação ficam em edição e só valem no "Atualizar", que volta para a página 1.
 */
@Component({
  selector: 'app-so-type-list',
  standalone: true,
  imports: [TranslateModule, ButtonModule, PaginatorModule, SkeletonModule, SoTypeCardComponent, SoTypeFilterComponent, IclGenericOrderingComponent],
  templateUrl: './so-type-list.component.html',
  styleUrl: './so-type-list.component.css',
})
export class SoTypeListComponent {
  private readonly service = inject(SoTypeService);
  private readonly router = inject(Router);

  /** Exceção ao padrão (7): o produto definiu 5 Tipos OS por página. */
  readonly rows = 5;
  readonly skeletons = [1, 2, 3, 4, 5];

  /** Campos ordenáveis, na ordem do card. */
  readonly sortFields: CampoOrdenavel[] = [
    { valor: 'code', tag: 'portal.generic.label.code' },
    { valor: 'summary', tag: 'portal.generic.label.summary' },
    { valor: 'typeName', tag: 'iclass.generic.label.so-type-type' },
    { valor: 'descriptionName', tag: 'iclass.generic.label.so-type-description' },
    { valor: 'technologyName', tag: 'iclass.generic.label.so-type-technology' },
    { valor: 'detailName', tag: 'iclass.generic.label.so-type-detail' },
    { valor: 'className', tag: 'portal.generic.label.service-class' },
    { valor: 'classType', tag: 'iclass.generic.label.so-class-type' },
    { valor: 'requires', tag: 'iclass.generic.label.so-type-requires' },
  ];

  readonly filtersOpen = signal(false);
  readonly sortOpen = signal(false);
  readonly loading = signal(false);
  readonly first = signal(0);

  /** Em edição (painel e chips). */
  readonly draftFilters = signal<SoTypeFilters>(emptySoTypeFilters());
  /** Ordenação inicial igual ao print de referência: Resumo, crescente. */
  readonly draftSort = signal<Ordenacao | null>({ campo: 'summary', direcao: 'asc' });

  /** Aplicados no último "Atualizar". */
  private readonly appliedFilters = signal<SoTypeFilters>(emptySoTypeFilters());
  private readonly appliedSort = signal<Ordenacao | null>({ campo: 'summary', direcao: 'asc' });

  readonly hasData = computed(() => this.service.views().length > 0);

  readonly result = computed(() => {
    const filters = this.appliedFilters();
    const sort = this.appliedSort();
    const items = this.service.views().filter((item) => matchesSoTypeFilters(item, filters));
    if (!sort) {
      return items;
    }
    const field = sort.campo as SortField;
    const direction = sort.direcao === 'asc' ? 1 : -1;
    return items.sort((a, b) => compare(a[field], b[field]) * direction);
  });

  readonly page = computed(() => this.result().slice(this.first(), this.first() + this.rows));

  /** Aplica o filtro e a ordenação em edição, volta para a página 1 e recarrega. */
  refresh(): void {
    this.appliedFilters.set(this.draftFilters());
    this.appliedSort.set(this.draftSort());
    this.first.set(0);
    this.loading.set(true);
    setTimeout(() => this.loading.set(false), 400);
  }

  onPageChange(event: PaginatorState): void {
    this.first.set(event.first ?? 0);
  }

  create(): void {
    this.router.navigate(['/so-types/new']);
  }
}

/** Vazios ("--") ficam por último na ordem crescente. */
function compare(a: string | number | null, b: string | number | null): number {
  if (a === b) return 0;
  if (a === null || a === '') return 1;
  if (b === null || b === '') return -1;
  return String(a).localeCompare(String(b), 'pt-BR', { sensitivity: 'base', numeric: true });
}
