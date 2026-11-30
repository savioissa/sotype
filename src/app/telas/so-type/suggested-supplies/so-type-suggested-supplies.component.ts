import { Component, Input, computed, inject, signal } from '@angular/core';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { PaginatorModule, PaginatorState } from 'primeng/paginator';
import { SkeletonModule } from 'primeng/skeleton';

import { DISCARD_NEW, confirmDiscard } from '../confirm-discard';
import { SoTypeService } from '../so-type.service';
import { SuggestedSupplyCardComponent } from './suggested-supply-card.component';
import { SoTypeCopySource, SuggestedSupplyCopyPanelComponent } from './suggested-supply-copy-panel.component';
import { SuggestedSupplyLinkPanelComponent } from './suggested-supply-link-panel.component';
import { SuggestedSupplyFilterComponent } from './suggested-supply-filter.component';
import { SuggestedSupplyFilters, emptySuggestedSupplyFilters, matchesSuggestedSupplyFilters } from './suggested-supply-filters';
import { SuggestedSupplyFormValue, SuggestedSupplyView } from './suggested-supply.model';
import { SuggestedSupplyNewComponent } from './suggested-supply-new.component';
import { SuggestedSupplyService } from './suggested-supply.service';
import { SoTypeSuggestedSupplySetsComponent } from './so-type-suggested-supply-sets.component';
import { SupplySectionComponent } from './supply-section.component';

/** O que está aberto na seção: só a lista, ou um dos painéis das ações do Adicionar. */
export type SuggestedSupplyMode = 'list' | 'new' | 'link' | 'copy';

/** Aba "Insumos sugeridos" da home do Tipo OS. */
@Component({
  selector: 'app-so-type-suggested-supplies',
  standalone: true,
  imports: [
    TranslateModule,
    ButtonModule,
    ConfirmDialogModule,
    OverlayPanelModule,
    PaginatorModule,
    SkeletonModule,
    SupplySectionComponent,
    SuggestedSupplyCardComponent,
    SuggestedSupplyNewComponent,
    SuggestedSupplyLinkPanelComponent,
    SuggestedSupplyCopyPanelComponent,
    SoTypeSuggestedSupplySetsComponent,
    SuggestedSupplyFilterComponent,
  ],
  providers: [ConfirmationService],
  templateUrl: './so-type-suggested-supplies.component.html',
  styleUrl: './so-type-suggested-supplies.component.css',
})
export class SoTypeSuggestedSuppliesComponent {
  private readonly soTypes = inject(SoTypeService);
  private readonly supplies = inject(SuggestedSupplyService);
  private readonly messages = inject(MessageService);
  private readonly confirmation = inject(ConfirmationService);
  private readonly translate = inject(TranslateService);

  private readonly id = signal<number>(NaN);

  @Input({ required: true }) set soTypeId(value: number) {
    this.id.set(value);
    this.mode.set('list');
  }
  get soTypeId(): number {
    return this.id();
  }

  readonly mode = signal<SuggestedSupplyMode>('list');
  readonly loading = signal(false);
  readonly filtersOpen = signal(false);
  /** Em edição (painel e chips) e aplicado no último "Atualizar". */
  readonly draftFilters = signal<SuggestedSupplyFilters>(emptySuggestedSupplyFilters());
  private readonly appliedFilters = signal<SuggestedSupplyFilters>(emptySuggestedSupplyFilters());

  private readonly linkedIds = computed(() => this.soTypes.raw().find((item) => item.id === this.id())?.suggestedSupplyIds ?? []);

  readonly linked = computed(() => this.supplies.viewsByIds(this.linkedIds()));

  /** Vinculados que atendem ao filtro aplicado. */
  readonly filtered = computed(() => this.linked().filter((item) => matchesSuggestedSupplyFilters(item, this.appliedFilters())));

  /** 3 por página; o paginador só aparece com mais de 3. */
  readonly rows = 3;
  readonly first = signal(0);

  /** Página atual; se a página ficou vazia (ex.: desvinculou o último dela), volta para a anterior. */
  readonly pageItems = computed(() => {
    const items = this.filtered();
    const first = this.first() >= items.length && items.length > 0 ? Math.floor((items.length - 1) / this.rows) * this.rows : this.first();
    return items.slice(first, first + this.rows);
  });

  readonly pageFirst = computed(() => {
    const total = this.filtered().length;
    return this.first() >= total && total > 0 ? Math.floor((total - 1) / this.rows) * this.rows : this.first();
  });

  onPageChange(event: PaginatorState): void {
    this.first.set(event.first ?? 0);
  }

  /** Para "Vincular": só os que ainda não estão neste Tipo OS. */
  readonly candidates = computed(() => {
    const linked = new Set(this.linkedIds());
    return this.supplies.views().filter((view) => !linked.has(view.id));
  });

  /** Para "Copiar": os outros Tipos OS, com os insumos sugeridos de cada um. */
  readonly copySources = computed<SoTypeCopySource[]>(() =>
    this.soTypes
      .raw()
      .filter((item) => item.id !== this.id())
      .map((item) => {
        const view = this.soTypes.findView(item.id)!;
        return {
          id: item.id,
          code: view.code,
          summary: view.summary,
          suggestedSupplies: this.supplies.viewsByIds(item.suggestedSupplyIds),
        };
      }),
  );

  readonly currentLinkedIds = computed(() => [...this.linkedIds()]);

  open(mode: SuggestedSupplyMode): void {
    this.mode.set(mode);
  }

  /** Cancelar o "Novo Insumo Sugerido": com algo preenchido, pede confirmação. */
  async cancelNew(hasData: boolean): Promise<void> {
    if (hasData && !(await confirmDiscard(this.confirmation, this.translate, DISCARD_NEW, 'iclass.generic.label.yes-exit'))) {
      return;
    }
    this.closePanel();
  }

  closePanel(): void {
    this.mode.set('list');
  }

  create(value: SuggestedSupplyFormValue): void {
    const created = this.supplies.create(value);
    this.soTypes.linkSupplies(this.id(), [created.id]);
    this.messages.add({ severity: 'success', summary: this.translate.instant('iclass.generic.label.suggested-supply-created'), life: 4000 });
    this.closePanel();
  }

  link(ids: number[]): void {
    this.soTypes.linkSupplies(this.id(), ids);
    this.messages.add({ severity: 'success', summary: this.translate.instant('iclass.generic.label.suggested-supplies-linked'), life: 4000 });
    this.closePanel();
  }

  copy(ids: number[]): void {
    this.soTypes.linkSupplies(this.id(), ids);
    this.messages.add({ severity: 'success', summary: this.translate.instant('iclass.generic.label.suggested-supplies-linked'), life: 4000 });
    this.closePanel();
  }

  /** Desvincular pede confirmação; o insumo sugerido continua existindo para outros Tipos OS. */
  confirmUnlink(item: SuggestedSupplyView): void {
    this.confirmation.confirm({
      header: this.translate.instant('iclass.generic.label.unlink-suggested-supply-title'),
      message: this.translate.instant('iclass.generic.label.confirm-unlinking'),
      acceptLabel: this.translate.instant('iclass.generic.button.yes-unlink'),
      rejectLabel: this.translate.instant('portal.generic.button.cancel'),
      acceptButtonStyleClass: 'btn--md btn--danger',
      rejectButtonStyleClass: 'btn--md btn--secondary',
      acceptIcon: 'none',
      rejectIcon: 'none',
      defaultFocus: 'reject',
      accept: () => {
        this.soTypes.unlinkSupply(this.id(), item.id);
        this.messages.add({ severity: 'success', summary: this.translate.instant('iclass.generic.label.suggested-supply-unlinked'), life: 4000 });
      },
    });
  }

  /** Aplica o filtro em edição e recarrega. */
  refresh(): void {
    this.appliedFilters.set(this.draftFilters());
    this.first.set(0);
    this.loading.set(true);
    setTimeout(() => this.loading.set(false), 400);
  }
}
