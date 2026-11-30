import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { TabViewModule } from 'primeng/tabview';
import { map } from 'rxjs';

import { ComSaidaProtegida } from '../../compartilhado/sair-sem-salvar.guard';
import { DISCARD_CHANGES, confirmDiscard } from '../confirm-discard';
import { SoTypeFormComponent, isSoTypeFormComplete } from '../form/so-type-form.component';
import { SoTypeFormValue } from '../so-type.model';
import { SoTypeService } from '../so-type.service';
import { SoTypeSuggestedSuppliesComponent } from '../suggested-supplies/so-type-suggested-supplies.component';
import { SoTypeSummaryCardComponent } from './so-type-summary-card.component';

/** Abas da home, na ordem em que aparecem. O valor fica na URL (`?tab=`). */
export const HOME_TABS = ['register', 'suggested-supplies'] as const;
export type SoTypeHomeTab = (typeof HOME_TABS)[number];

/** Home de um Tipo OS: breadcrumb, card de resumo à esquerda e as abas Cadastro e Insumos sugeridos. */
@Component({
  selector: 'app-so-type-home',
  standalone: true,
  imports: [
    RouterLink,
    TranslateModule,
    ButtonModule,
    ConfirmDialogModule,
    TabViewModule,
    SoTypeFormComponent,
    SoTypeSummaryCardComponent,
    SoTypeSuggestedSuppliesComponent,
  ],
  providers: [ConfirmationService],
  templateUrl: './so-type-home.component.html',
  styleUrl: './so-type-home.component.css',
})
export class SoTypeHomeComponent implements ComSaidaProtegida {
  private readonly service = inject(SoTypeService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly messages = inject(MessageService);
  private readonly translate = inject(TranslateService);
  private readonly confirmation = inject(ConfirmationService);

  private readonly id = toSignal(this.route.paramMap.pipe(map((params) => Number(params.get('id')))), {
    initialValue: NaN,
  });

  private readonly tab = toSignal(
    this.route.queryParamMap.pipe(map((params) => params.get('tab') as SoTypeHomeTab | null)),
    { initialValue: null },
  );

  readonly tabIndex = computed(() => Math.max(0, HOME_TABS.indexOf(this.tab() ?? 'register')));

  readonly soType = computed(() => this.service.findView(this.id()));

  /** Valores salvos, para o formulário fora da edição e para o Cancelar. */
  readonly savedValue = computed(() => {
    const raw = this.service.findRaw(this.id());
    return raw ? this.service.toFormValue(raw) : null;
  });

  readonly editing = signal(false);
  readonly draft = signal<SoTypeFormValue | null>(null);

  readonly canSave = computed(() => {
    const draft = this.draft();
    return !!draft && isSoTypeFormComplete(draft) && !this.service.isCombinationTaken(draft, this.id());
  });

  /** Na edição, algum campo difere do que está salvo? */
  private get hasChanges(): boolean {
    return this.editing() && JSON.stringify(this.draft()) !== JSON.stringify(this.savedValue());
  }

  /** Guard da rota (breadcrumb, menu, voltar do navegador): edição com alterações pede confirmação. */
  podeSair(): boolean | Promise<boolean> {
    return !this.hasChanges || confirmDiscard(this.confirmation, this.translate, DISCARD_CHANGES);
  }

  get currentId(): number {
    return this.id();
  }

  selectTab(index: number): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { tab: HOME_TABS[index] === 'register' ? null : HOME_TABS[index] },
      queryParamsHandling: 'merge',
      replaceUrl: true,
    });
  }

  edit(): void {
    this.draft.set(this.savedValue());
    this.editing.set(true);
  }

  /** Sem alteração, sai da edição direto; com alteração, pede confirmação. */
  async cancel(): Promise<void> {
    if (this.hasChanges && !(await confirmDiscard(this.confirmation, this.translate, DISCARD_CHANGES))) {
      return;
    }
    this.closeEditing();
  }

  private closeEditing(): void {
    this.draft.set(null);
    this.editing.set(false);
  }

  save(): void {
    const draft = this.draft();
    if (!draft || !this.canSave()) {
      return;
    }
    this.service.update(this.id(), draft);
    this.messages.add({ severity: 'success', summary: this.translate.instant('iclass.generic.label.so-type-updated'), life: 4000 });
    this.closeEditing();
  }
}
