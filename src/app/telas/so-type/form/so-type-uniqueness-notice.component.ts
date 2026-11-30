import { Component, Input } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

import { SoTypeUniquenessState } from '../so-type.model';

/**
 * Aviso sobre a combinação Tipo + Descrição + Tecnologia + Detalhe, que deve ser única.
 * info: combinação incompleta · error: já existe · success: combinação disponível.
 */
@Component({
  selector: 'app-so-type-uniqueness-notice',
  standalone: true,
  imports: [TranslateModule],
  templateUrl: './so-type-uniqueness-notice.component.html',
  styleUrl: './so-type-uniqueness-notice.component.css',
})
export class SoTypeUniquenessNoticeComponent {
  @Input() state: SoTypeUniquenessState = 'info';
}
