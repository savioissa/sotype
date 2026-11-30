import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { PrimeTemplate } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { ChipModule } from 'primeng/chip';
import { DropdownModule } from 'primeng/dropdown';
import { InputTextModule } from 'primeng/inputtext';
import { MultiSelectModule } from 'primeng/multiselect';

import { FiltroTexto, OpcaoOperador, filtroTextoVazio, operadoresTexto } from '../../compartilhado/filtro-texto';
import { SUPPLY_SET_STATUS_LABELS, SupplySetStatus } from './suggested-supply.model';
import { SupplySetFilters, emptySupplySetFilters } from './supply-set-filters';

type TextField = 'code' | 'supplyCode';

/**
 * Filtro de conjuntos de insumos sugeridos (seção e painel Vincular Conjunto).
 * `parte="painel"` mostra os campos; `parte="chips"` mostra "Filtros selecionados".
 * Nada aqui muda a lista: quem usa aplica o filtro no "Atualizar".
 */
@Component({
  selector: 'app-supply-set-filter',
  standalone: true,
  imports: [FormsModule, TranslateModule, PrimeTemplate, ButtonModule, ChipModule, DropdownModule, InputTextModule, MultiSelectModule],
  templateUrl: './supply-set-filter.component.html',
  styleUrl: './supply-set-filter.component.css',
})
export class SupplySetFilterComponent {
  private static sequence = 0;
  /** Prefixo dos ids: o filtro pode aparecer mais de uma vez na aba. */
  protected readonly uid = 'supply-set-filter-' + ++SupplySetFilterComponent.sequence;

  /** Filtro em edição. */
  @Input({ required: true }) filtro: SupplySetFilters = emptySupplySetFilters();
  @Input() parte: 'painel' | 'chips' = 'painel';

  @Output() filtroChange = new EventEmitter<SupplySetFilters>();

  protected readonly operadores = operadoresTexto();
  protected readonly statusLabels: Record<string, string> = SUPPLY_SET_STATUS_LABELS;
  protected readonly statusOptions = (Object.keys(SUPPLY_SET_STATUS_LABELS) as SupplySetStatus[]).map((value) => ({
    value,
    label: SUPPLY_SET_STATUS_LABELS[value],
  }));

  protected readonly textFields: { field: TextField; label: string }[] = [
    { field: 'code', label: 'portal.generic.label.code' },
    { field: 'supplyCode', label: 'iclass.generic.label.supply-code' },
  ];

  protected get filledText(): { field: TextField; label: string }[] {
    return this.textFields.filter((f) => this.filtro[f.field].valor.trim());
  }

  protected get hasChips(): boolean {
    return this.filledText.length > 0 || this.filtro.statuses.length > 0;
  }

  protected operador(field: TextField): OpcaoOperador {
    return this.operadores.find((o) => o.valor === this.filtro[field].operador) ?? this.operadores[0];
  }

  protected changeText(field: TextField, change: Partial<FiltroTexto>): void {
    this.emit({ ...this.filtro, [field]: { ...this.filtro[field], ...change } });
  }

  protected changeStatuses(statuses: SupplySetStatus[] | null): void {
    this.emit({ ...this.filtro, statuses: statuses ?? [] });
  }

  protected removeText(field: TextField): void {
    this.emit({ ...this.filtro, [field]: filtroTextoVazio() });
  }

  protected clear(): void {
    this.emit(emptySupplySetFilters());
  }

  private emit(filtro: SupplySetFilters): void {
    this.filtro = filtro;
    this.filtroChange.emit(filtro);
  }
}
