import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';

import { IclGenericNavigationHandlerComponent } from '../../compartilhado/icl-generic-navigation-handler/icl-generic-navigation-handler.component';

import { SUPPLY_SET_STATUS_LABELS, SuggestedSupplySetView } from './suggested-supply.model';
import { SuggestedSupplyTableComponent } from './suggested-supply-table.component';

/**
 * Card de um conjunto de insumos sugeridos: Código e quantidade de insumos; a seta abre a tabela dos insumos.
 * Vinculado (padrão): ações desvincular e abrir. Selecionável: caixa de seleção à esquerda, sem desvincular.
 */
@Component({
  selector: 'app-suggested-supply-set-card',
  standalone: true,
  imports: [FormsModule, TranslateModule, ButtonModule, CheckboxModule, SuggestedSupplyTableComponent, IclGenericNavigationHandlerComponent],
  templateUrl: './suggested-supply-set-card.component.html',
  styleUrl: './suggested-supply-set-card.component.css',
})
export class SuggestedSupplySetCardComponent {
  @Input({ required: true }) supplySet!: SuggestedSupplySetView;
  @Input() selectable = false;
  @Input() selected = false;
  @Input() expanded = false;

  @Output() selectedChange = new EventEmitter<boolean>();
  @Output() unlink = new EventEmitter<SuggestedSupplySetView>();

  readonly statusLabels = SUPPLY_SET_STATUS_LABELS;

  toggle(): void {
    this.expanded = !this.expanded;
  }
}
