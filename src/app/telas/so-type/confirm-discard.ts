import { TranslateService } from '@ngx-translate/core';
import { ConfirmationService } from 'primeng/api';

/** Mensagens da confirmação de descarte. */
export const DISCARD_NEW = 'iclass.generic.label.discard-new-confirm';
export const DISCARD_CHANGES = 'iclass.generic.label.discard-changes-confirm';

/**
 * Modal "Atenção" antes de perder o que foi preenchido ("Sim, cancelar" / "Não, continuar editando").
 * Resolve `true` se o usuário aceitar perder os dados; fechar pelo X ou pelo Esc conta como "não".
 */
export function confirmDiscard(
  confirmation: ConfirmationService,
  translate: TranslateService,
  messageTag: string,
  /** Texto do botão que aceita perder os dados. Padrão: "Sim, cancelar". */
  acceptTag = 'portal.generic.label.yes-cancel',
): Promise<boolean> {
  return new Promise((resolve) => {
    confirmation.confirm({
      header: translate.instant('portal.model.tree.label.attention'),
      message: translate.instant(messageTag),
      acceptLabel: translate.instant(acceptTag),
      rejectLabel: translate.instant('portal.generic.label.no-keep-editing'),
      acceptButtonStyleClass: 'btn--md btn--danger',
      rejectButtonStyleClass: 'btn--md btn--secondary',
      acceptIcon: 'none',
      rejectIcon: 'none',
      defaultFocus: 'reject',
      accept: () => resolve(true),
      reject: () => resolve(false),
    });
  });
}
