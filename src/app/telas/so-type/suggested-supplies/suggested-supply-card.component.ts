import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';

import { IclGenericNavigationHandlerComponent } from '../../compartilhado/icl-generic-navigation-handler/icl-generic-navigation-handler.component';
import { SUPPLY_KIND_LABELS, SuggestedSupplyView } from './suggested-supply.model';
import { formatQuantity, supplyDescription } from './supply-format';

/**
 * Card de um insumo sugerido.
 * Vinculado (padrão): ações desvincular e abrir. Selecionável: caixa de seleção à esquerda, sem desvincular.
 */
@Component({
  selector: 'app-suggested-supply-card',
  standalone: true,
  imports: [FormsModule, TranslateModule, ButtonModule, CheckboxModule, IclGenericNavigationHandlerComponent],
  templateUrl: './suggested-supply-card.component.html',
  styleUrl: './suggested-supply-card.component.css',
})
export class SuggestedSupplyCardComponent {
  @Input({ required: true }) suggestedSupply!: SuggestedSupplyView;
  @Input() selectable = false;
  @Input() selected = false;

  @Output() selectedChange = new EventEmitter<boolean>();
  @Output() unlink = new EventEmitter<SuggestedSupplyView>();

  readonly kindLabels = SUPPLY_KIND_LABELS;

  get description(): string {
    return supplyDescription(this.suggestedSupply.supply);
  }

  quantity(value: number): string {
    return formatQuantity(value, this.suggestedSupply.supply.unit);
  }
}
