import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { PrimeTemplate } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { ChipModule } from 'primeng/chip';
import { DropdownModule } from 'primeng/dropdown';

export type DirecaoOrdenacao = 'asc' | 'desc';

/** Campo que pode ser usado para ordenar. */
export interface CampoOrdenavel {
  valor: string;
  /** Tag do nome do campo. */
  tag: string;
}

/** Ordenador definido: campo e direção. */
export interface Ordenacao {
  campo: string;
  direcao: DirecaoOrdenacao;
}

const TAG_DIRECAO: Record<DirecaoOrdenacao, string> = {
  asc: 'portal.generic.label.ascending',
  desc: 'portal.generic.label.descending'
};

/**
 * Ordenação das listas. Recebe só os campos ordenáveis e a entidade a que pertencem.
 * `parte="painel"` mostra o painel "Ordenar por" (botão Ordenação do cabeçalho);
 * `parte="chips"` mostra a linha "Ordenadores aplicados" (com "Limpar Ordenação" à direita), que continua visível com o painel fechado.
 * Como no filtro, nada aqui muda a lista: quem a usa aplica a ordenação no "Atualizar".
 */
@Component({
  selector: 'app-icl-generic-ordering',
  standalone: true,
  imports: [FormsModule, TranslateModule, PrimeTemplate, ButtonModule, ChipModule, DropdownModule],
  templateUrl: './icl-generic-ordering.component.html',
  styleUrl: './icl-generic-ordering.component.css'
})
export class IclGenericOrderingComponent {
  private static sequencia = 0;
  /** Prefixo dos ids: a ordenação pode aparecer mais de uma vez na página. */
  protected readonly uid = 'icl-generic-ordering-' + ++IclGenericOrderingComponent.sequencia;

  /** Campos ordenáveis, na ordem do dropdown. */
  @Input({ required: true }) campos: CampoOrdenavel[] = [];
  /** Tag da entidade dona dos campos (ex.: Almoxarifado – Código). */
  @Input({ required: true }) tagEntidade = '';
  /** Ordenação em edição; `null` = nenhum ordenador. */
  @Input() ordenacao: Ordenacao | null = null;
  @Input() parte: 'painel' | 'chips' = 'painel';

  @Output() ordenacaoChange = new EventEmitter<Ordenacao | null>();

  protected readonly direcoes: DirecaoOrdenacao[] = ['asc', 'desc'];
  /** Record<string, …>: o item do dropdown chega no template sem tipo. */
  protected readonly tagDirecao: Record<string, string> = TAG_DIRECAO;

  protected tagCampo(valor: string): string {
    return this.campos.find((c) => c.valor === valor)?.tag ?? valor;
  }

  protected mudarCampo(campo: string | null): void {
    this.emitir(campo ? { campo, direcao: this.ordenacao?.direcao ?? 'asc' } : null);
  }

  protected mudarDirecao(direcao: DirecaoOrdenacao): void {
    if (this.ordenacao) {
      this.emitir({ ...this.ordenacao, direcao });
    }
  }

  protected remover(): void {
    this.emitir(null);
  }

  private emitir(ordenacao: Ordenacao | null): void {
    this.ordenacao = ordenacao;
    this.ordenacaoChange.emit(ordenacao);
  }
}
