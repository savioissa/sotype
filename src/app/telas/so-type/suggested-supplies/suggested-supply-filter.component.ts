import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { PrimeTemplate } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { ChipModule } from 'primeng/chip';
import { DropdownModule } from 'primeng/dropdown';
import { InputTextModule } from 'primeng/inputtext';

import { FiltroTexto, OpcaoOperador, filtroTextoVazio, operadoresTexto } from '../../compartilhado/filtro-texto';
import {
  SUGGESTED_SUPPLY_FILTER_LABELS,
  SuggestedSupplyFilterField,
  SuggestedSupplyFilters,
  emptySuggestedSupplyFilters,
} from './suggested-supply-filters';

/**
 * Filtro de insumos sugeridos (seção, painel Vincular e Novo Conjunto).
 * `parte="painel"` mostra os campos; `parte="chips"` mostra "Filtros selecionados".
 * Nada aqui muda a lista: quem usa aplica o filtro no "Atualizar".
 */
@Component({
  selector: 'app-suggested-supply-filter',
  standalone: true,
  imports: [FormsModule, TranslateModule, PrimeTemplate, ButtonModule, ChipModule, DropdownModule, InputTextModule],
  templateUrl: './suggested-supply-filter.component.html',
  styleUrl: './suggested-supply-filter.component.css',
})
export class SuggestedSupplyFilterComponent {
  private static sequence = 0;
  /** Prefixo dos ids: o filtro pode aparecer mais de uma vez na aba. */
  protected readonly uid = 'suggested-supply-filter-' + ++SuggestedSupplyFilterComponent.sequence;

  /** Filtro em edição. */
  @Input({ required: true }) filtro: SuggestedSupplyFilters = emptySuggestedSupplyFilters();
  @Input() parte: 'painel' | 'chips' = 'painel';

  @Output() filtroChange = new EventEmitter<SuggestedSupplyFilters>();

  protected readonly fields = Object.keys(SUGGESTED_SUPPLY_FILTER_LABELS) as SuggestedSupplyFilterField[];
  protected readonly labels = SUGGESTED_SUPPLY_FILTER_LABELS;
  protected readonly operadores = operadoresTexto();

  protected get filled(): SuggestedSupplyFilterField[] {
    return this.fields.filter((f) => this.filtro[f].valor.trim());
  }

  protected operador(field: SuggestedSupplyFilterField): OpcaoOperador {
    return this.operadores.find((o) => o.valor === this.filtro[field].operador) ?? this.operadores[0];
  }

  protected change(field: SuggestedSupplyFilterField, change: Partial<FiltroTexto>): void {
    this.emit({ ...this.filtro, [field]: { ...this.filtro[field], ...change } });
  }

  protected remove(field: SuggestedSupplyFilterField): void {
    this.emit({ ...this.filtro, [field]: filtroTextoVazio() });
  }

  protected clear(): void {
    this.emit(emptySuggestedSupplyFilters());
  }

  private emit(filtro: SuggestedSupplyFilters): void {
    this.filtro = filtro;
    this.filtroChange.emit(filtro);
  }
}
