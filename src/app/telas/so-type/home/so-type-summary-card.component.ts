import { Component, Input } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

import { SoTypeView } from '../so-type.model';

/** Card lateral da home com o resumo do Tipo OS: código em destaque e os demais campos abaixo. */
@Component({
  selector: 'app-so-type-summary-card',
  standalone: true,
  imports: [TranslateModule],
  templateUrl: './so-type-summary-card.component.html',
  styleUrl: './so-type-summary-card.component.css',
})
export class SoTypeSummaryCardComponent {
  @Input({ required: true }) soType!: SoTypeView;
}
