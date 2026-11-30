import { Component, Input } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

import { SUPPLY_KIND_LABELS, SuggestedSupplyView } from './suggested-supply.model';
import { formatQuantity, supplyDescription } from './supply-format';

/** Tabela só de leitura com os insumos sugeridos de um conjunto. */
@Component({
  selector: 'app-suggested-supply-table',
  standalone: true,
  imports: [TranslateModule],
  templateUrl: './suggested-supply-table.component.html',
  styleUrl: './suggested-supply-table.component.css',
})
export class SuggestedSupplyTableComponent {
  @Input({ required: true }) suggestedSupplies: SuggestedSupplyView[] = [];

  readonly kindLabels = SUPPLY_KIND_LABELS;

  description(item: SuggestedSupplyView): string {
    return supplyDescription(item.supply);
  }

  quantity(value: number): string {
    return formatQuantity(value, null);
  }
}
