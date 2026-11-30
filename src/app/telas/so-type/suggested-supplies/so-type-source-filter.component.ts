import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { PrimeTemplate } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { ChipModule } from 'primeng/chip';
import { DropdownModule } from 'primeng/dropdown';
import { InputTextModule } from 'primeng/inputtext';

import { FiltroTexto, OpcaoOperador, filtroTextoVazio, operadoresTexto } from '../../compartilhado/filtro-texto';
import { SoTypeSourceFilters, emptySoTypeSourceFilters } from './so-type-source-filters';

type Field = keyof SoTypeSourceFilters;

/**
 * Filtro dos Tipos OS nos painéis "Copiar de outro Tipo OS" (insumos e conjuntos): Código e Resumo.
 * `parte="painel"` mostra os campos; `parte="chips"` mostra "Filtros selecionados".
 * Nada aqui muda a lista: quem usa aplica o filtro no "Atualizar".
 */
@Component({
  selector: 'app-so-type-source-filter',
  standalone: true,
  imports: [FormsModule, TranslateModule, PrimeTemplate, ButtonModule, ChipModule, DropdownModule, InputTextModule],
  templateUrl: './so-type-source-filter.component.html',
  styleUrl: './so-type-source-filter.component.css',
})
export class SoTypeSourceFilterComponent {
  private static sequence = 0;
  /** Prefixo dos ids: o filtro aparece nos dois painéis de cópia. */
  protected readonly uid = 'so-type-source-filter-' + ++SoTypeSourceFilterComponent.sequence;

  /** Filtro em edição. */
  @Input({ required: true }) filtro: SoTypeSourceFilters = emptySoTypeSourceFilters();
  @Input() parte: 'painel' | 'chips' = 'painel';

  @Output() filtroChange = new EventEmitter<SoTypeSourceFilters>();

  protected readonly operadores = operadoresTexto();
  protected readonly fields: { field: Field; label: string }[] = [
    { field: 'code', label: 'portal.generic.label.code' },
    { field: 'summary', label: 'portal.generic.label.summary' },
  ];

  protected get filled(): { field: Field; label: string }[] {
    return this.fields.filter((f) => this.filtro[f.field].valor.trim());
  }

  protected operador(field: Field): OpcaoOperador {
    return this.operadores.find((o) => o.valor === this.filtro[field].operador) ?? this.operadores[0];
  }

  protected change(field: Field, change: Partial<FiltroTexto>): void {
    this.emit({ ...this.filtro, [field]: { ...this.filtro[field], ...change } });
  }

  protected remove(field: Field): void {
    this.emit({ ...this.filtro, [field]: filtroTextoVazio() });
  }

  protected clear(): void {
    this.emit(emptySoTypeSourceFilters());
  }

  private emit(filtro: SoTypeSourceFilters): void {
    this.filtro = filtro;
    this.filtroChange.emit(filtro);
  }
}
