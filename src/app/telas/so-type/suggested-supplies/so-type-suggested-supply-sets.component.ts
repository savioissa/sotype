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
import { SuggestedSupplySetCardComponent } from './suggested-supply-set-card.component';
import { SoTypeSetCopySource, SuggestedSupplySetCopyPanelComponent } from './suggested-supply-set-copy-panel.component';
import { SuggestedSupplySetLinkPanelComponent } from './suggested-supply-set-link-panel.component';
import { SuggestedSupplySetFormValue, SuggestedSupplySetNewComponent } from './suggested-supply-set-new.component';
import { SuggestedSupplySetView } from './suggested-supply.model';
import { SuggestedSupplyService } from './suggested-supply.service';
import { SupplySectionComponent } from './supply-section.component';
import { SupplySetFilterComponent } from './supply-set-filter.component';
import { SupplySetFilters, emptySupplySetFilters, matchesSupplySetFilters } from './supply-set-filters';

/** O que está aberto na seção: só a lista, ou um dos painéis das ações do Adicionar. */
export type SupplySetMode = 'list' | 'new' | 'link' | 'copy';

/**
 * Seção "Conjunto de Insumos sugeridos" da aba Insumos sugeridos. Mesma lógica da seção de insumos:
 * criar, vincular, copiar de outro Tipo OS e desvincular. É independente dos insumos avulsos.
 */
@Component({
  selector: 'app-so-type-suggested-supply-sets',
  standalone: true,
  imports: [
    TranslateModule,
    ButtonModule,
    ConfirmDialogModule,
    OverlayPanelModule,
    PaginatorModule,
    SkeletonModule,
    SupplySectionComponent,
    SuggestedSupplySetCardComponent,
    SuggestedSupplySetNewComponent,
    SuggestedSupplySetLinkPanelComponent,
    SuggestedSupplySetCopyPanelComponent,
    SupplySetFilterComponent,
  ],
  providers: [ConfirmationService],
  templateUrl: './so-type-suggested-supply-sets.component.html',
  styleUrl: './so-type-suggested-supply-sets.component.css',
})
export class SoTypeSuggestedSupplySetsComponent {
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

  readonly mode = signal<SupplySetMode>('list');
  readonly loading = signal(false);
  readonly filtersOpen = signal(false);
  /** Em edição (painel e chips) e aplicado no último "Atualizar". */
  readonly draftFilters = signal<SupplySetFilters>(emptySupplySetFilters());
  private readonly appliedFilters = signal<SupplySetFilters>(emptySupplySetFilters());

  private readonly linkedIds = computed(
    () => this.soTypes.raw().find((item) => item.id === this.id())?.suggestedSupplySetIds ?? [],
  );

  readonly linked = computed(() => this.supplies.setViewsByIds(this.linkedIds()));

  /** Vinculados que atendem ao filtro aplicado. */
  readonly filtered = computed(() => this.linked().filter((set) => matchesSupplySetFilters(set, this.appliedFilters())));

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

  /** Para "Novo": todos os insumos sugeridos. */
  readonly allSupplies = computed(() => this.supplies.views());

  /** Para "Vincular": só os conjuntos que ainda não estão neste Tipo OS. */
  readonly candidates = computed(() => {
    const linked = new Set(this.linkedIds());
    return this.supplies.setViews().filter((view) => !linked.has(view.id));
  });

  /** Se não há nenhum conjunto cadastrado, o "Vincular" mostra "Nenhum conjunto de insumos cadastrado". */
  readonly hasRegisteredSets = computed(() => this.supplies.setViews().length > 0);

  /** Para "Copiar": os outros Tipos OS que têm conjuntos vinculados, com os conjuntos de cada um. */
  readonly copySources = computed<SoTypeSetCopySource[]>(() =>
    this.soTypes
      .raw()
      .filter((item) => item.id !== this.id() && item.suggestedSupplySetIds.length > 0)
      .map((item) => {
        const view = this.soTypes.findView(item.id)!;
        return {
          id: item.id,
          code: view.code,
          summary: view.summary,
          supplySets: this.supplies.setViewsByIds(item.suggestedSupplySetIds),
        };
      }),
  );

  readonly currentLinkedIds = computed(() => [...this.linkedIds()]);

  open(mode: SupplySetMode): void {
    this.mode.set(mode);
  }

  closePanel(): void {
    this.mode.set('list');
  }

  /** Cancelar o "Novo Conjunto": com algo preenchido, pede confirmação. */
  async cancelNew(hasData: boolean): Promise<void> {
    if (hasData && !(await confirmDiscard(this.confirmation, this.translate, DISCARD_NEW))) {
      return;
    }
    this.closePanel();
  }

  create(value: SuggestedSupplySetFormValue): void {
    const created = this.supplies.createSet(value.code, value.status, value.suggestedSupplyIds);
    this.soTypes.linkSupplySets(this.id(), [created.id]);
    this.messages.add({ severity: 'success', summary: this.translate.instant('iclass.generic.label.supply-set-created'), life: 4000 });
    this.closePanel();
  }

  link(ids: number[]): void {
    this.soTypes.linkSupplySets(this.id(), ids);
    this.messages.add({ severity: 'success', summary: this.translate.instant('iclass.generic.label.supply-sets-linked'), life: 4000 });
    this.closePanel();
  }

  copy(ids: number[]): void {
    this.soTypes.linkSupplySets(this.id(), ids);
    this.messages.add({ severity: 'success', summary: this.translate.instant('iclass.generic.label.supply-sets-linked'), life: 4000 });
    this.closePanel();
  }

  /** Desvincular pede confirmação; o conjunto continua existindo para outros Tipos OS. */
  confirmUnlink(set: SuggestedSupplySetView): void {
    this.confirmation.confirm({
      header: this.translate.instant('iclass.generic.label.unlink-supply-set-title'),
      message: this.translate.instant('iclass.generic.label.confirm-unlinking'),
      acceptLabel: this.translate.instant('iclass.generic.button.yes-unlink'),
      rejectLabel: this.translate.instant('portal.generic.button.cancel'),
      acceptButtonStyleClass: 'btn--md btn--danger',
      rejectButtonStyleClass: 'btn--md btn--secondary',
      acceptIcon: 'none',
      rejectIcon: 'none',
      defaultFocus: 'reject',
      accept: () => {
        this.soTypes.unlinkSupplySet(this.id(), set.id);
        this.messages.add({ severity: 'success', summary: this.translate.instant('iclass.generic.label.supply-set-unlinked'), life: 4000 });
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
