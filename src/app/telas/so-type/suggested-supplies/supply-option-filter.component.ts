import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { PrimeTemplate } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { ChipModule } from 'primeng/chip';
import { DropdownModule } from 'primeng/dropdown';
import { InputTextModule } from 'primeng/inputtext';

import { FiltroTexto, OpcaoOperador, filtroTextoVazio, operadoresTexto } from '../../compartilhado/filtro-texto';

/** Um campo de texto do filtro: chave e tag do rótulo. */
export interface SupplyOptionFilterField {
  field: string;
  label: string;
}

/** Valores do filtro, por chave do campo. */
export type SupplyOptionFilters = Record<string, FiltroTexto>;

/**
 * Filtro da escolha do insumo no "Novo Insumo Sugerido". Os campos mudam com a aba
 * (Material, Equipamento, Tipo de Equipamento); todos são texto com operador.
 * `parte="painel"` mostra os campos; `parte="chips"` mostra "Filtros selecionados".
 * Nada aqui muda a lista: quem usa aplica o filtro no "Atualizar".
 */
@Component({
  selector: 'app-supply-option-filter',
  standalone: true,
  imports: [FormsModule, TranslateModule, PrimeTemplate, ButtonModule, ChipModule, DropdownModule, InputTextModule],
  templateUrl: './supply-option-filter.component.html',
  styleUrl: './supply-option-filter.component.css',
})
export class SupplyOptionFilterComponent {
  private static sequence = 0;
  protected readonly uid = 'supply-option-filter-' + ++SupplyOptionFilterComponent.sequence;

  /** Campos da aba atual, na ordem do painel. */
  @Input({ required: true }) fields: SupplyOptionFilterField[] = [];
  /** Filtro em edição. Campo sem valor no objeto conta como vazio. */
  @Input({ required: true }) filtro: SupplyOptionFilters = {};
  @Input() parte: 'painel' | 'chips' = 'painel';

  @Output() filtroChange = new EventEmitter<SupplyOptionFilters>();

  protected readonly operadores = operadoresTexto();

  protected value(field: string): FiltroTexto {
    return this.filtro[field] ?? filtroTextoVazio();
  }

  protected get filled(): SupplyOptionFilterField[] {
    return this.fields.filter((f) => this.value(f.field).valor.trim());
  }

  /** Grade do padrão de lista: 1 a 2 filtros em 2 colunas, 3 em 3, 4 ou mais em 4. */
  protected get columnClass(): string {
    const count = this.fields.length;
    return count >= 4 ? 'col-3' : count === 3 ? 'col-4' : 'col-6';
  }

  protected operador(field: string): OpcaoOperador {
    return this.operadores.find((o) => o.valor === this.value(field).operador) ?? this.operadores[0];
  }

  protected change(field: string, change: Partial<FiltroTexto>): void {
    this.emit({ ...this.filtro, [field]: { ...this.value(field), ...change } });
  }

  protected remove(field: string): void {
    this.emit({ ...this.filtro, [field]: filtroTextoVazio() });
  }

  protected clear(): void {
    this.emit({});
  }

  private emit(filtro: SupplyOptionFilters): void {
    this.filtro = filtro;
    this.filtroChange.emit(filtro);
  }
}
