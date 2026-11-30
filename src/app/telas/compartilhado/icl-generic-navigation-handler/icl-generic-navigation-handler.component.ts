import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { Router } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonModule } from 'primeng/button';

/**
 * Botão Abrir dos cards. Navega na hora, sem carregamento no botão: carregar o registro e tratar
 * o registro que não existe mais é responsabilidade da página de destino.
 * Sem `rota`, só emite `aberto` (registro que não tem página neste protótipo).
 */
@Component({
  selector: 'app-icl-generic-navigation-handler',
  standalone: true,
  imports: [TranslateModule, ButtonModule],
  templateUrl: './icl-generic-navigation-handler.component.html',
  styleUrl: './icl-generic-navigation-handler.component.css'
})
export class IclGenericNavigationHandlerComponent {
  private readonly router = inject(Router);

  /** Destino do Abrir (comandos do `router.navigate`); `null` = sem página. */
  @Input() rota: unknown[] | null = null;
  /** Nome do registro, para o rótulo acessível ("Abrir Alimentação"). */
  @Input() nomeRegistro = '';
  @Input() desabilitado = false;

  @Output() aberto = new EventEmitter<void>();

  protected abrir(): void {
    this.aberto.emit();
    if (this.rota) {
      this.router.navigate(this.rota);
    }
  }
}
