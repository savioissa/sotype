import { CanDeactivateFn } from '@angular/router';

/** Página com dados que podem ser perdidos ao sair. */
export interface ComSaidaProtegida {
  /** `true` (ou a promessa de `true`) libera a saída; com dados não salvos, a página pede confirmação. */
  podeSair(): boolean | Promise<boolean>;
}

/**
 * Sair da página por outro caminho que não o Cancelar (menu, link, voltar do navegador): a página
 * decide se pede confirmação. Recarregar ou fechar a aba do navegador não avisa.
 */
export const sairSemSalvarGuard: CanDeactivateFn<ComSaidaProtegida> = (pagina) => pagina?.podeSair?.() ?? true;
