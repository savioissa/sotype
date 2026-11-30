import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonModule } from 'primeng/button';

import { SupplyOption } from './suggested-supply.model';

/**
 * Um insumo na escolha do "Novo Insumo Sugerido".
 * Colunas por tipo: Material (Código, Descrição, Unidade de medida, Categoria),
 * Equipamento (Código, Descrição, Descrição do tipo de equipamento), Tipo de Equipamento (Descrição).
 */
@Component({
  selector: 'app-supply-option-card',
  standalone: true,
  imports: [TranslateModule, ButtonModule],
  templateUrl: './supply-option-card.component.html',
  styleUrl: './supply-option-card.component.css',
})
export class SupplyOptionCardComponent {
  @Input({ required: true }) option!: SupplyOption;
  /** Mostra o link "Selecionar" (lista de escolha). Desligado no insumo já escolhido. */
  @Input() selectable = true;

  @Output() select = new EventEmitter<SupplyOption>();
}
