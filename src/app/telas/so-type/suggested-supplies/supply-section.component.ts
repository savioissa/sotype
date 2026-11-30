import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

/**
 * Seção recolhível da aba: seta, título com a quantidade e ações à direita.
 * Ações entram pelo atributo `section-actions`; o restante do conteúdo é o corpo.
 */
@Component({
  selector: 'app-supply-section',
  standalone: true,
  imports: [TranslateModule],
  templateUrl: './supply-section.component.html',
  styleUrl: './supply-section.component.css',
})
export class SupplySectionComponent {
  @Input({ required: true }) heading!: string;
  @Input() count = 0;
  @Input() expanded = true;

  @Output() expandedChange = new EventEmitter<boolean>();

  toggle(): void {
    this.expanded = !this.expanded;
    this.expandedChange.emit(this.expanded);
  }
}
