import { Component, Input } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

import { IclGenericNavigationHandlerComponent } from '../../compartilhado/icl-generic-navigation-handler/icl-generic-navigation-handler.component';
import { CLASS_TYPE_LABELS, REQUIREMENT_LABELS, SoTypeView } from '../so-type.model';

/** Card de um Tipo OS na lista: pares rótulo e valor e o botão Abrir. */
@Component({
  selector: 'app-so-type-card',
  standalone: true,
  imports: [TranslateModule, IclGenericNavigationHandlerComponent],
  templateUrl: './so-type-card.component.html',
  styleUrl: './so-type-card.component.css',
})
export class SoTypeCardComponent {
  @Input({ required: true }) soType!: SoTypeView;

  readonly requirementLabels = REQUIREMENT_LABELS;
  readonly classTypeLabels = CLASS_TYPE_LABELS;
}
